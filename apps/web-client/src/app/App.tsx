import { PreviewModal } from '../components/common/PreviewModal'
import { PageLayout } from '../components/layout/PageLayout'
import { HomePage } from '../pages/HomePage/HomePage'
import { PublicPreviewProvider, usePublicPreview } from './providers/PublicPreviewProvider'

function PublicPage() {
  const {
    navigation,
    panel,
    closePanel,
    notice,
    draft,
    query,
    savePanel,
    selectService,
    planning,
    login,
    openPanel,
    join,
  } = usePublicPreview()

  return <PageLayout
    navigation={navigation}
    onSelectService={selectService}
    onGetStarted={planning}
    onLogin={login}
    onOpenPanel={(title, copy) => openPanel({ title, copy })}
    onJoin={join}
    modal={panel && <PreviewModal panel={panel} close={closePanel} notice={notice} draft={draft} defaultCity={query.city} onSave={savePanel} />}
  >
    <HomePage />
  </PageLayout>
}

export default function App() {
  return <PublicPreviewProvider><PublicPage /></PublicPreviewProvider>
}
