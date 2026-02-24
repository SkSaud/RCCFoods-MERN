import React from 'react'
import { useCart, useDispatchCart } from '../components/ContextReducer'

export default function Cart() {

  let data = useCart();
  let dispatch = useDispatchCart();

  if (data.length === 0) {
    return (
      <div>
        <div className='m-5 w-100 text-center fs-3 text-light'>
          The Cart is Empty!
        </div>
      </div>
    )
  }

  const handleCheckOut = async () => {

    try {

      let userEmail = localStorage.getItem("userEmail");

      if (!userEmail) {
        alert("Please Login First");
        return;
      }

      let response = await fetch("http://localhost:5000/api/orderData", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          order_data: data,
          email: userEmail,
          order_date: new Date().toDateString()
        })
      });

      const json = await response.json();
      console.log(json);

      if (json.success) {
        dispatch({ type: "DROP" });
        alert("Order Placed Successfully");
      }

    } catch (error) {
      console.log("Fetch Error:", error);
      alert("Server not responding");
    }
  }

  let totalPrice = data.reduce((total, food) => total + food.price, 0);

  return (
    <div>
      <div className='container m-auto mt-5 table-responsive'>
        <table className='table table-hover table-light'>
          <thead className='fs-4'>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Quantity</th>
              <th>Option</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {data.map((food, index) => (
              <tr key={index}>
                <th>{index + 1}</th>
                <td>{food.name}</td>
                <td>{food.qty}</td>
                <td>{food.size}</td>
                <td>{food.price}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => dispatch({ type: "REMOVE", index })}
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h1 className='fs-2 text-light'>
          Total Price: {totalPrice}/-
        </h1>

        <button
          className='btn bg-danger mt-3'
          onClick={handleCheckOut}
        >
          Check Out
        </button>

      </div>
    </div>
  )
}