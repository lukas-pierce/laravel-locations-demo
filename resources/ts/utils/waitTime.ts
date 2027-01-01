export default function waitTime(time = 1000) {
  return new Promise<void>(resolve => setTimeout(resolve, time))
}
