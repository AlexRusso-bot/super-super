import { DynamicModule } from './DynamicModule'

export const Layout = () => (
  <>
      <DynamicModule path="header" />
      <DynamicModule path="body" />
  </>
)
