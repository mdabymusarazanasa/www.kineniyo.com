"use client";

// Component's
import Productcard from "@/components/main/productcard/productcard";

export default function Home() {
  return (
    <div className="productgrid">
      <Productcard
        img="https://plus.unsplash.com/premium_photo-1664392147011-2a720f214e01?q=80&w=578&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D 578w"
        name="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, ipsam aliquid illum eligendi voluptates sequi totam. Laudantium hic ratione debitis accusamus, quod eius a rem dignissimos neque dolor! Animi, maxime?"
      />
      <Productcard
        img="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        name="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, ipsam aliquid illum eligendi voluptates sequi totam. Laudantium hic ratione debitis accusamus, quod eius a rem dignissimos neque dolor! Animi, maxime?"
      />
      <Productcard
        img="/logo.png"
        name="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, ipsam aliquid illum eligendi voluptates sequi totam. Laudantium hic ratione debitis accusamus, quod eius a rem dignissimos neque dolor! Animi, maxime?"
      />
      <Productcard
        img="/logob.png"
        name="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, ipsam aliquid illum eligendi voluptates sequi totam. Laudantium hic ratione debitis accusamus, quod eius a rem dignissimos neque dolor! Animi, maxime?"
      />
    </div>
  );
}