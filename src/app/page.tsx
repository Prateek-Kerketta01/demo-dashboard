import BestSellers from '@/components/Home/BestSellers'
import FeaturedCategories from '@/components/Home/FeaturedCategories'
import Hero from '@/components/Home/Hero'
import WhyChooseUs from '@/components/Home/WhyChooseUs'
import React from 'react'

export default function page() {
  return (
    <>
    <Hero />
    <FeaturedCategories />
    <WhyChooseUs />
    <BestSellers />
    </>
  )
}
