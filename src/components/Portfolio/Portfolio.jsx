import React, { useContext, useState } from "react";
import "./Portfolio.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

// Images
import WeatherApp from "../../img/weatherapp.png";
import Ecommerce from "../../img/ecommerce.png";
import EMS from "../../img/e.m.s.png";
import CarRantal from "../../img/carrantal.png";
import FoodRecipeApp from "../../img/foodrecipeapp.png";
import HotalBooking from "../../img/hotalbooking.png";
import EcommerceClothing from "../../img/ecommerceclothing.png";
import ChatApp from "../../img/chatapp.png";
import Inotebook from "../../img/inotebook.png";

import { themeContext } from "../../Context";

const Portfolio = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  // State to store selected project
  const [selectedProject, setSelectedProject] = useState(null);

  // Project Data
  const projects = [
    {
      img: WeatherApp,
      title: "Weather App",
      description: "The Weather Website is a responsive and user-friendly application developed using React.js for dynamic UI rendering and Tailwind CSS for modern, clean, and fully responsive styling. It provides real-time weather information by integrating the Weather API, allowing users to get accurate forecasts for any city around the world."
    },
    {
      img: Ecommerce,
      title: "E-commerce Website",
      description: "This project is built using the MERN stack—MongoDB, Express, React, and Node.js—and it's designed specifically for selling electronic gadgets.The website aims to provide a user-friendly platform where customers can browse and purchase a variety of gadgets, such as smartphones, laptops, headphones, and other tech accessories. It offers key e-commerce features, including user authentication for secure access, advanced search and filtering to help users find the right products, and a product upload function to keep the inventory up to date."
    },
    {
      img: HotalBooking,
      title: "Hotel Booking Website",
      description: "This is a hotel booking platform developed with React.js, Tailwind CSS, and JavaScript. Users can search, view, and book hotels with secure payments via Stripe . MongoDB is used for storing hotel data, user profiles, and booking records.."
    },
    {
      img: EMS,
      title: "Employee Management System",
      description: "The Employee Task Management Website is a task assignment and tracking system designed for businesses. It allows managers to assign tasks to employees and enables employees to update their task status."
    },
    {
      img: CarRantal,
      title: "Car Rental Website",
      description: "The Car Rental Website is a full-stack application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js) to provide a smooth and efficient platform for customers to rent vehicles online. The platform allows users to search for available cars based on city, area, model, and rental dates, view detailed information, and make reservations seamlessly."
    },
    {
      img: ChatApp,
      title: "Chat Application",
      description: "This project is a complex MERN stack project that is built with  reactjs , nodejs,  m ongodb, mongoose, jwt, b crypt, and many more. This project is a complete MERN stack project that has all the features that a MERN stack project should have.We are building a complete real-time chat website  with all the features like login, signup , send videos, send images ,  recive video and images ,  reply the videos and images and chats,  and many more."
    },
    {
      img: FoodRecipeApp,
      title: "Food Recipe App",
      description: "The Food Recipe Website is a recipe search and discovery platform that allows users to search for various food recipes using an external API. Users can view recipe details, ingredients, and preparation steps."
    },
    {
      img: EcommerceClothing,
      title: "E-commerce Clothing Store",
      description: "This project is an online store built with React.js, Tailwind CSS, and JavaScript for a smooth user experience .It allows users to browse products, manage their cart, and make secure payments using PayPal .MongoDB is used to store product data, user info, and order details."
    },
    {
      img: Inotebook,
      title: "iNotebook App",
      description: "The iNotebook Website is a secure and personal note-taking application developed using React.js. It is designed to let users create, edit, and delete their own tasks or notes in a private environment where no one else can view them. Each user’s data is stored securely, ensuring complete confidentiality.Upon logging in, the client can add tasks separately, organizing them according to their needs. "
    }
  ];

  return (
    <div className="portfolio" id="portfolio">
      {/* heading */}
      <span style={{ color: darkMode ? "white" : "" }}>Recent Projects</span>
      <span>Portfolio</span>

      {/* slider */}
      <Swiper
        spaceBetween={130}
        slidesPerView={3}
        grabCursor={true}
        className="portfolio-slider"
      >
        {projects.map((project, index) => (
          <SwiperSlide key={index}>
            <div
              onClick={() => setSelectedProject(selectedProject === index ? null : index)}
              style={{ cursor: "pointer" }}
            >
              <img src={project.img} alt={project.title} />
              {/* Show info only when clicked */}
              {selectedProject === index && (
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Portfolio;
