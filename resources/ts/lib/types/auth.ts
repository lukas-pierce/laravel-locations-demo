import type { ID } from '~/lib/types'

/**
 * @see UserResource.php
 */
export interface UserResource {
  id: ID
  name: string
  email: string
}
