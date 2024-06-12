// import { LogoImage } from "@public/images";
// import React from "react";
// import "@components/orders/invoice.css";

// const Invoice = () => {
//   const style = {
//     table: {
//       "": "",
//     },
//     clientName: {
//       fontSize: "50px",
//     },
//   };
//   return (
//     <div>
//       <div>
//         <img src={LogoImage} alt="image logo" className="h-16 w-3" />
//       </div>

//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           marginTop: "10px",
//         }}
//       >
//         <div>
//           <h1 style={style.clientName}>Client Name</h1>
//           <div style={{ marginTop: "10px" }}>
//             <p style={{ fontSize: "20px" }}>
//               Invoice Date:{" "}
//               <span style={{ fontWeight: "bold" }}>May 12, 2024</span>
//             </p>
//             <p style={{ fontSize: "20px" }}>
//               Invoice No.<span style={{ fontWeight: "bold" }}>12345</span>
//             </p>
//           </div>
//         </div>

//         <div>
//           <h1 style={{ fontSize: "20px" }}>Anvil Co</h1>
//           <p style={{ fontSize: "20px" }}>A-135 Yojana Vihar , Delhi 110092</p>
//           <p style={{ fontSize: "20px" }}>hello@gmail.com</p>
//         </div>
//       </div>

//       <table
//         style={{ margin: "70px 0px", fontSize: "0.875em" }}
//         className=" "
//       >
//         <thead>
//           <tr>
//             <th className="heading-quantity">Qty</th>
//             <th className="heading-description">Description</th>
//             <th className="heading-price">Price</th>
//             <th className="heading-subtotal">Subtotal</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td>2</td>
//             <td>Blue large widgets</td>
//             <td className="right">$15.00</td>
//             <td className="bold">$30.00</td>
//           </tr>
//           <tr>
//             <td>4</td>
//             <td>Green medium widgets</td>
//             <td className="right">$10.00</td>
//             <td className="bold">$40.00</td>
//           </tr>
//           <tr>
//             <td>5</td>
//             <td>Red small widgets with logo</td>
//             <td className="right">$7.00</td>
//             <td className="bold">$35.00</td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Invoice;

// const invoiceTemplate = (data:any) => `
//   <!DOCTYPE html>
//   <html lang="en">
//   <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Invoice</title>
//     <style>
//       body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
//       .invoice-container { max-width: 800px; margin: auto; padding: 20px; border: 1px solid #eee; }
//       .invoice-header { display: flex; justify-content: space-between; align-items: center; }
//       .invoice-header h1 { margin: 0; }
//       .invoice-details { margin-top: 20px; }
//       .invoice-details table { width: 100%; border-collapse: collapse; }
//       .invoice-details th, .invoice-details td { padding: 8px; border: 1px solid #ddd; text-align: left; }
//       .invoice-details th { background-color: #F4F4F4; }
//       .invoice-total { text-align: right; margin-top: 20px; }
//       .invoice-total h2 { margin: 0; }
//     </style>
//   </head>
//   <body>
//     <div class="invoice-container">
//       <div class="invoice-header">
//         <h1>Invoice</h1>
//         <div>
//           <p><strong>Date:</strong> ${data.date}</p>
//           <p><strong>Invoice #:</strong> ${data.invoiceNumber}</p>
//         </div>
//       </div>
//       <div class="invoice-details">
//         <table>
//           <thead>
//             <tr>
//               <th>Description</th>
//               <th>Quantity</th>
//               <th>Price</th>
//               <th>Total</th>
//             </tr>
//           </thead>
//           <tbody>
//             ${data.items.map((item:any) => `
//               <tr>
//                 <td>${item.description}</td>
//                 <td>${item.quantity}</td>
//                 <td>${item.price}</td>
//                 <td>${item.total}</td>
//               </tr>
//             `).join('')}
//           </tbody>
//         </table>
//       </div>
//       <div class="invoice-total">
//         <h2>Total: $${data.total}</h2>
//       </div>
//     </div>
//   </body>
//   </html>
// `;
// const generateInvoice = (data) => {
//   const iframe = document.createElement('iframe');
//   iframe.style.width = '100%';
//   iframe.style.height = '600px';
//   document.body.appendChild(iframe);
//   const invoiceHTML = invoiceTemplate(data);
//   iframe.contentDocument.open();
//   iframe.contentDocument.write(invoiceHTML);
//   iframe.contentDocument.close();
// };

import { IOrder, IOrderItem } from '@interfaces/Order';

  export const invoiceTemplate = (data: IOrder) => `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/invoice.css">
    <title>Invoice</title>
    <style>table {
      width: 100%;
      border-collapse: collapse;
    }
    
    table tr td {
      padding: 0;
    }
    
    table tr td:last-child {
      text-align: right;
    }
    
    .bold {
      font-weight: bold;
    }
    
    .right {
      text-align: right;
    }
    
    .large {
      font-size: 1.75em;
    }
    
    .total {
      font-weight: bold;
      color: #fb7578;
    }
    
    .logo-container {
      margin: 20px 0 40px 0;
    }
    
    .invoice-info-container {
      font-size: 0.875em;
    }
    .invoice-info-container td {
      padding: 4px 0;
    }
    
    .client-name {
      font-size: 1.5em;
      vertical-align: top;
    }
    
    .line-items-container {
      margin: 70px 0;
      font-size: 0.875em;
    }
    
    .line-items-container th {
      text-align: left;
      color: #999;
      border-bottom: 2px solid #ddd;
      padding: 10px 0 15px 0;
      font-size: 0.75em;
      text-transform: uppercase;
    }
    
    .line-items-container th:last-child {
      text-align: right;
    }
    
    .line-items-container td {
      padding: 15px 0;
    }
    
    .line-items-container tbody tr:first-child td {
      padding-top: 25px;
    }
    
    .line-items-container.has-bottom-border tbody tr:last-child td {
      padding-bottom: 25px;
      border-bottom: 2px solid #ddd;
    }
    
    .line-items-container.has-bottom-border {
      margin-bottom: 0;
    }
    
    .line-items-container th.heading-quantity {
      width: 50px;
    }
    .line-items-container th.heading-price {
      text-align: right;
      width: 100px;
    }
    .line-items-container th.heading-subtotal {
      width: 100px;
    }
    
    .payment-info {
      width: 38%;
      font-size: 0.75em;
      line-height: 1.5;
    }
    
    .footer {
      margin-top: 100px;
    }
    
    .footer-thanks {
      font-size: 1.125em;
    }
    
    .footer-thanks img {
      display: inline-block;
      position: relative;
      top: 1px;
      width: 16px;
      margin-right: 4px;
    }
    
    .footer-info {
      float: right;
      margin-top: 5px;
      font-size: 1.2em;
      color: #ccc;
    }
    
    .footer-info span {
      padding: 0 5px;
      color: black;
    }
    
    .footer-info span:last-child {
      padding-right: 0;
    }
    
    .page-container {
      display: none;
    }</style>
  </head>
  <body>
    <div class="page-container">
        Page
        <span class="page"></span>
        of
        <span class="pages"></span>
      </div>
      
      <div class="logo-container">
        <img
          style="height: 100px"
          src="/images/logo.png"
        >
      </div>
      
      <table class="invoice-info-container">
        <tr>
          <td rowspan="2" class="client-name">
            Client Name
          </td>
          <td>
            ${data.shipping_address.full_name}
          </td>
        </tr>
        <tr>
          <td>
            ${data.shipping_address.address}
          </td>
        </tr>
        <tr>
          <td>
            Invoice Date: <strong>${data.order_datetime}</strong>
          </td>
          <td>
            ${data.shipping_address.city}  ${data.shipping_address.state}  ${data.shipping_address.pincode} India
          </td>
        </tr>
        <tr>
          <td>
            Invoice No: <strong>${data.s_no}</strong>
          </td>
          <td>
            ${data.shipping_address.email ? data.shipping_address.email : ""}
          </td>
        </tr>
      </table>
      
      
      <table class="line-items-container">
        <thead>
          <tr>
            <th class="heading-quantity">Qty</th>
            <th class="heading-description">Description</th>
            <th class="heading-price">Price</th>
            <th class="heading-subtotal">Subtotal</th>
          </tr>
        </thead>
        <tbody>
        ${data.products.map((item:IOrderItem) =>`
          <tr>
            <td>${item.quantity}</td>
            <td>${item.item.name}</td>
            <td class="right"> &#8377;${Number(item.item.price).toFixed(2)}</td>
            <td class="bold"> &#8377; ${(item.quantity * item.item.price).toFixed(2)}</td>
          </tr>
        `).join('')}
         
        </tbody>
      </table>
      
      
      <table class="line-items-container has-bottom-border">
        <thead>
          <tr>
            <th>Payment Info</th>
            <th>Payment On</th>
            <th>Total Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="payment-info">
              <div>
                Payment Method: <strong>${data.payment_method}</strong>
              </div>
              
            </td>
            <td class="">${data.order_datetime}</td>
            <td class="large total"> &#8377; ${Number(data.total).toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      
      <div class="footer">
        <div class="footer-info">
           <span>${data.shipping_address.email ? data.shipping_address.email : ""}</span> |
          <span>${data.shipping_address.phone}</span> 
        </div>
        <div class="footer-thanks">
          <span>Thank you!</span>
        </div>
      </div>
  </body>
  </html>
  `;

