import { RegionFilter } from '../../../features/filter-by-region/ui/RegionFilter'
import { PopulationSort } from '../../../features/sorting/ui/PopulationSort'
import styles from './FilterSortPanel.module.scss'

export const FilterSortPanel = () => {
    return <ul className={styles.filterSortPanel}>
        <li className={styles.panelItem}><RegionFilter /></li>
        <li className={styles.panelItem}><PopulationSort /></li>
    </ul>
}