import React from 'react'
import Sidebar from '../../components/admin/SideBar'
import Header from '../../components/admin/Header'
import ProductList from '../../components/products/ProductList'
import Charts from '../../components/charts/Charts'
import TopSellersTable from '../../components/tables/TopSellersTable '
import { sellersData } from '../../api/table'

const Index = () => {
  return (
    <div>
      
      <Sidebar/>
      <Header/>
      <ProductList/>
      <Charts/>
     <div style={{ padding: "20px" }}>
      <h1 style={{ fontWeight: "bold", marginBottom: "20px" }}>Top Sellers</h1>
      <TopSellersTable data={sellersData} />
    </div>
      
    </div>
  )
}

export default Index
