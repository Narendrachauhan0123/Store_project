import Breadcrumbs from '@components/breadcrumb'
import CategoriesPage from '@components/categories/categoriesPage'
import GlobalSection from '@components/globalSection'
import React from 'react'

const ViewAllCategories = () => {
  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Order Complete" />
      </div>

      <GlobalSection className="mt-10 mb-96">
        <CategoriesPage />
      </GlobalSection>
    </div>
  )
}

export default ViewAllCategories