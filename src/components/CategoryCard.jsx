import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { imageUrl } from '../data/books'

export default function CategoryCard({ category, index = 0 }) {
  return <motion.div className="category-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }}>
    <Link to={`/explore?category=${encodeURIComponent(category.name)}`} style={{ backgroundColor: category.tone }}>
      <img src={imageUrl(category.image, 500)} alt="" loading="lazy" />
      <div className="category-overlay"><span>{category.count} titles</span><strong>{category.name}</strong></div><i className="category-arrow"><ArrowUpRight size={18} /></i>
    </Link>
  </motion.div>
}
