import { AbilityBuilder, Ability } from '@casl/ability'
import * as ACCESS_ROUTES from '@configs/accessRoutes'

export type Subjects = string
export type Actions = 'VIEW' | 'MANAGE'

export type AppAbility = Ability<[Actions, Subjects]> | undefined

export const AppAbility = Ability as any
export type ACLObj = {
  action: Actions
  subject: string
}

export type AccessControlsType = string[]

/**
 * Please define your own Ability rules according to your app requirements.
 * We have just shown Admin and Client rules for demo purpose where
 * admin can manage everything and client can just visit ACL page
 */

const defineRulesFor = (accessControls: AccessControlsType) => {
  const { can, rules } = new AbilityBuilder(AppAbility)

  accessControls
    .filter(access => {
      const route = ACCESS_ROUTES[access as keyof typeof ACCESS_ROUTES]
      return route !== undefined
    })
    .forEach(access => {
      const parsedAccess = access.split('_') // USER_MANAGEMENT_VIEW -> [USER, MANAGEMENT, VIEW]
      const action = parsedAccess.at(-1) // VIEW
      can(action, ACCESS_ROUTES[access as keyof typeof ACCESS_ROUTES])
    })

  return rules
}

export const buildAbilityFor = (accessControls: AccessControlsType): AppAbility => {
  return new AppAbility(defineRulesFor(accessControls), {
    // https://casl.js.org/v5/en/guide/subject-type-detection
    // @ts-ignore
    detectSubjectType: object => object!.type
  })
}

export const defaultACLObj: ACLObj = {
  action: 'MANAGE',
  subject: 'all'
}

export default defineRulesFor

// temporary using this utility function to check all child routes & gain access.
// still exploring how to do it with @casl/ability.
export function hasAccess(rules: any = [], currentRoute: string): boolean {
  return rules?.some((r: any) => r?.subject?.some((routeAccess: string) => matchRoute(currentRoute, routeAccess)))
}

export function matchRoute(currentRoute: string, allowedRoute: string): boolean {
  const regex = new RegExp('^' + allowedRoute.replace('*', '.*') + '$')
  return regex.test(currentRoute)
}
