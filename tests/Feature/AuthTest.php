<?php

use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Hash;

beforeEach(function () {
    $this->withHeader('Origin', config('app.url'));
});

test('registration signs the user in and dispatches the registration event once', function () {
    Event::fake([Registered::class]);

    $response = $this->postJson('/api/register', [
        'name' => 'Lukas Pierce',
        'email' => 'Lukas@example.com',
        'password' => 'new-password',
    ])->assertCreated();

    $user = User::where('email', 'lukas@example.com')->sole();
    $response->assertCookie(config('session.cookie'));
    $response->assertExactJson(['data' => [
        'id' => $user->id,
        'name' => 'Lukas Pierce',
        'email' => 'lukas@example.com',
    ]]);

    expect(Hash::check('new-password', $user->password))->toBeTrue();
    $this->assertAuthenticatedAs($user);
    Event::assertDispatchedOnce(Registered::class);
});

test('registration rejects invalid credentials', function (array $changes, string $field) {
    User::factory()->create(['email' => 'taken@example.com']);
    $userCount = User::count();

    $this->postJson('/api/register', array_merge([
        'name' => 'Lukas Pierce',
        'email' => 'lukas@example.com',
        'password' => 'new-password',
    ], $changes))->assertUnprocessable()->assertJsonValidationErrors($field);

    $this->assertGuest();
    $this->assertDatabaseCount('users', $userCount);
})->with([
    'blank name' => [['name' => '   '], 'name'],
    'invalid email' => [['email' => 'invalid'], 'email'],
    'existing email' => [['email' => 'Taken@example.com'], 'email'],
    'short password' => [['password' => 'short'], 'password'],
]);

test('the SPA can load the current user with the login session cookie', function () {
    $user = User::factory()->create(['email' => 'lukas@example.com']);
    Event::fake([Registered::class]);

    $response = $this->postJson('/api/login', [
        'email' => 'Lukas@example.com',
        'password' => 'password',
    ])->assertOk()->assertExactJson(['data' => $user->only('id', 'name', 'email')]);

    Event::assertNotDispatched(Registered::class);

    $cookie = $response->getCookie(config('session.cookie'), false);
    Auth::forgetGuards();

    $this->withCredentials()
        ->withUnencryptedCookie($cookie->getName(), $cookie->getValue())
        ->getJson('/api/user')
        ->assertOk()
        ->assertExactJson($response->json());
});

test('login rejects invalid credentials without identifying unknown emails', function (string $email) {
    User::factory()->create(['email' => 'lukas@example.com']);

    $this->postJson('/api/login', [
        'email' => $email,
        'password' => 'wrong-password',
    ])->assertUnprocessable()->assertJsonPath('errors.email.0', __('auth.failed'));

    $this->assertGuest();
})->with(['lukas@example.com', 'unknown@example.com']);

test('login and registration require a stateful request', function (string $path) {
    $this->withoutHeader('Origin')->postJson($path)->assertForbidden();
})->with(['/api/login', '/api/register']);

test('authenticated users cannot replace their session through login or registration', function (string $path) {
    $user = User::factory()->create();

    $this->actingAs($user)->postJson($path)
        ->assertForbidden()
        ->assertJsonStructure(['message'])
        ->assertHeaderMissing('Location');
    $this->assertAuthenticatedAs($user);
})->with(['/api/register', '/api/login']);

test('logout clears the session', function () {
    $this->actingAs(User::factory()->create())
        ->withSession(['marker' => true])
        ->postJson('/api/logout')
        ->assertNoContent()
        ->assertSessionMissing('marker');

    $this->assertGuest();
});

test('logout succeeds when another tab has already signed out', function () {
    $this->actingAs(User::factory()->create());

    $this->postJson('/api/logout')->assertNoContent();
    $this->postJson('/api/logout')->assertNoContent();
    $this->assertGuest();
});

test('guests can log out without losing their session data', function () {
    $this->withSession(['marker' => true])
        ->postJson('/api/logout')
        ->assertNoContent()
        ->assertSessionHas('marker', true);
});

test('guests cannot access the current user', function () {
    $this->getJson('/api/user')->assertUnauthorized();
});

test('login and registration are rate limited', function (string $path) {
    for ($attempt = 0; $attempt < 5; $attempt++) {
        $this->postJson($path)->assertUnprocessable();
    }

    $this->postJson($path)->assertTooManyRequests();
})->with(['/api/login', '/api/register']);
