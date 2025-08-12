import { Layout } from '@/app/layout'
import { EventsContextProvider } from '@/app/providers'
import { Lines } from '@/shared/ui/lines'
import { Title } from '@/shared/ui/title'
import { AnimateMenu } from '@/widgets/animateMenu'
import { PaginationYears } from '@/widgets/paginationYears'
import { Slider } from '@/widgets/slider'

export const App = () => {
  return (
    <EventsContextProvider>
      <Layout>
        <Lines />
        <Title />
        <AnimateMenu />
        <PaginationYears />
        <Slider />
      </Layout>
    </EventsContextProvider>
  )
}
