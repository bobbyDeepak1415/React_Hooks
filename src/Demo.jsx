import React, { Suspense } from 'react'

const ProductsPage = () => {



  return (
    <main>
      <Suspense  fallback={<p>Loading products...</p>}>
<ProductsSection/>
      </Suspense>
      
    <Suspense fallback={<p>Loading reviews...</p>}>
<ReviewsSection/>
    </Suspense>
    </main>
  )
}


async function ProductsSection() {
  try{

    const products=await getProducts()
    return <ProductList products={products}/>
  } catch(error){
console.log("failed to fetch",error)
}
}
async function ReviewsSection() {
  try{

    const reviews=await getReviews()
    return <ReviewsList reviews={reviews}/>
  }
  catch(error){

    console.log("failed to fetch",error)
  }
}



export default ProductsPage
