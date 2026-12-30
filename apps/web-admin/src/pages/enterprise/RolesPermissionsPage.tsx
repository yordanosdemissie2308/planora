import { PermissionMatrix } from '../../components/enterprise/PermissionMatrix'
import { Notice } from '../../components/ui/Notice'

export function RolesPermissionsPage() {
  return (
    <>
      <Notice title="Proposed scopes only" text="This matrix illustrates least privilege and separation of duties. It does not implement or replace backend authorization."/>
      <PermissionMatrix/>
    </>
  )
}
