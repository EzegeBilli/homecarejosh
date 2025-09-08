import styles from './RowFiveSection.module.css'
import fiveimg from '../../../assets/images/png/row-five-img.png'

const RowFiveSection = () => {
  return (
    <section className={styles.section_container}>
      <img src={fiveimg} alt="" />
    </section>
  )
}

export default RowFiveSection
