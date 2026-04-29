import React from "react";
import "./Solution.css";
import x3 from "../assets/x3.png";
import x16 from "../assets/x16.png";
import x14 from "../assets/x14.jpg";
import x18 from "../assets/x18.jpg";
import x19 from "../assets/x19.png";
import x20 from "../assets/x20.png";

import { HiOutlineSquares2X2 } from "react-icons/hi2"; // school
import { FiShoppingCart } from "react-icons/fi"; // ecommerce
import { FiUsers } from "react-icons/fi"; // pet/shop
import { GiMeditation } from "react-icons/gi"; // yoga
import { FaCar } from "react-icons/fa"; // car
import { MdOutlineLocalShipping } from "react-icons/md"; // supply

const data = [
  {
    icon: <HiOutlineSquares2X2 />,
    title: "School Management",
    desc: "Centralize your business operations with comprehensive ERP solutions integrating finance, HR, manufacturing, and supply chain.",
    points: [
      "Centralized Data Management",
      "Automated Reporting & Insights",
      "Real-time Resource Planning",
      "Scalable Cloud Architecture",
    ],
    img: x3,
  },
  {
    icon: <FiShoppingCart />,
    title: "E-Commerce Platform",
    desc: "Scalable and secure B2B/B2C e-commerce platforms designed for high conversion rates and seamless digital shopping experiences.",
    points: [
      "Custom Responsive Storefronts",
      "Secure Payment Gateways",
      "Omnichannel Inventory Control",
      "AI-Driven Product Recommendations",
    ],
    img: x16,
  },
  {
    icon: <FiUsers />,
    title: "PET SHOP",
    desc: "Build stronger customer relationships and automate complex sales workflows with our intelligent CRM software platforms.",
    points: [
      "Sales Pipeline Tracking",
      "Marketing Campaign Automation",
      "Customer Support Portals",
      "Seamless 3rd Party Integrations",
    ],
    img: x14,
  },
  {
    icon: <GiMeditation />,
    title: "Yoga app",
    desc: "Leverage artificial intelligence to gain predictive insights, automate complex tasks, and create highly personalized user experiences.",
    points: [
      "Predictive Data Analytics",
      "Natural Language Processing",
      "Intelligent Chatbots & Assistants",
      "Custom AI Model Training",
    ],
    img: x18,
  },
  {
    icon: <FaCar />,
    title: "Car Resale",
    desc: "Transform raw complex data into actionable business insights with our powerful business intelligence dashboards and tools.",
    points: [
      "Interactive Visual Dashboards",
      "Secure Data Warehousing",
      "Custom Performance Reporting",
    ],
    img: x19,
  },
  {
    icon: <MdOutlineLocalShipping />,
    title: "Supply Chain Solutions",
    desc: "Optimize logistics operations, track global inventory in real-time, and improve supplier collaboration with smart SCM software.",
    points: [
      "Real-time Fleet Tracking",
      "Multi-vendor Management",
      "AI Demand Forecasting",
      "Intelligent Route Optimization",
    ],
    img: x20,
 },
];

// const Card = ({ item }) => {
//   return (
//     <div className="card">
//       <img src={item.img} alt={item.title} className="card-img" />
//       <h3>{item.title}</h3>
//       <p className="desc">{item.desc}</p>
//       <ul>
//         {item.points.map((point, index) => (
//           <li key={index}>✔ {point}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };


const Card = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="scard">
      <img src={item.img} alt={item.title} className="scard-img" />

      {/* Title + Icon (Figma style) */}
      <div className="scard-title">
        <div className="sicon-box">
           {item.icon} 
        </div>
        <h3>{item.title}</h3>
      </div>

      <p className="sdesc">{item.desc}</p>

      <ul>
        {item.points.map((point, index) => (
          <li key={index}>✔ {point}</li>
        ))}
      </ul>
    </div>
  );
};


const Solution = () => {
  return (
    <div className="ssolutions">
      <h1>Enterprise-Grade Solutions</h1>
      <p className="ssubtitle">
        Pre-built and custom software platforms designed to streamline operations,
        enhance customer experiences, and drive digital transformation across your organization.
      </p>
      <div className="sgrid">
        {data.map((item, index) => (
          <Card key={index} item={item} />
        ))}
      </div>
    </div>
  );
};
export default Solution;