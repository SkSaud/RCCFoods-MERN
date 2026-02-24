import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function MyOrder() {

    const [orderData, setorderData] = useState(null)

    const fetchMyOrder = async () => {
        console.log("EMAIL:", localStorage.getItem('userEmail'))

        await fetch("http://localhost:5000/api/myorderData", {   // ✅ FIXED HERE
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: localStorage.getItem('userEmail')
            })
        }).then(async (res) => {
            let response = await res.json()
            console.log("RESPONSE:", response)
            setorderData(response)
        })
    }

    useEffect(() => {
        fetchMyOrder()
    }, [])

    return (
        <div>
            <Navbar />

            <div className='container'>
                <div className='row'>

     {orderData?.orderData?.order_data?.length > 0 ?

    orderData.orderData.order_data.slice(0).reverse().map((order, index) => {

        return (
            <div key={index} className="w-100">

                {/* DATE */}
                {order[0]?.Order_date &&
                    <div className='m-auto mt-5'>
                        <h5>{new Date(order[0].Order_date).toDateString()}</h5>
                        <hr />
                    </div>
                }

                {/* ITEMS */}
                {order.slice(1).map((item, i) => (
                    <div key={i} className='col-12 col-md-6 col-lg-3'>
                        <div className="card mt-3" style={{ width: "16rem", maxHeight: "360px" }}>
                            {/* <img
                                src={item.img}
                                className="card-img-top"
                                alt="food"
                                style={{ height: "120px", objectFit: "cover" }}
                            /> */}
                            <div className="card-body">
                                <h5 className="card-title">{item.name}</h5>
                                <div className='container w-100 p-0'>
                                    <span className='m-1'>{item.qty}</span>
                                    <span className='m-1'>{item.size}</span>
                                    <div className='d-inline ms-2 fs-5'>
                                        ₹{item.price}/-
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

            </div>
        )
    })

    : <h4 className="text-center mt-5">No Orders Found</h4>
}
                </div>
            </div>

            <Footer />
        </div>
    )
}