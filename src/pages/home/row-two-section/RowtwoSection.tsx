import styles from './RowtwoSection.module.css'
import dashboard from '../../../assets/images/png/dashboard.png'

const RowtwoSection = () => {
  return (
    <section className={styles.section_container}>
      <img src={dashboard} alt="" />
    </section>
  )
}

export default RowtwoSection
