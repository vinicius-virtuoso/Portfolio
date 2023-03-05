import Skeleton from 'react-loading-skeleton'
import { SkeletonCard } from './styles'

export const SkeletonComponent = () => {
  return (
    <SkeletonCard>
      <Skeleton
        style={{ height: '100%' }}
        baseColor="#121214"
        highlightColor="#202024"
      />
    </SkeletonCard>
  )
}
