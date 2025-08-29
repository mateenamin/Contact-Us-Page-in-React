import React, { useState } from "react";
import style from "./ContactForm.module.css";
import Button from "../Button/Button";
import { MdMessage } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { MdOutlineEmail } from "react-icons/md";

const ContactForm = () => {
  const [Name,setName] =useState("mateen");
    const [Email,setEmail] =useState("mateenamin1122");
    const [Text,setText] =useState("anything");

  const onSubmit = (event) => {

    event.preventDefault();
     setName(event.target[0].value)
      setEmail(event.target[1].value)
       setText(event.target[2].value)
    // console.log("name",event.target[0].value);
    // console.log("email",event.target[1].value);
    // console.log("text",event.target[2].value);
  };

  return (
    <>
      <section className={style.container}>
        <div className={style.contact_form}>
          <div className={style.top_button}>
            {/* using props get button values */}
            <Button
              text="VIA SUPPORT CHAT"
              icon={<MdMessage fontSize="24px" />}
            />
            <Button text="VIA CALL" icon={<MdCall fontSize="24px" />} />
          </div>

          <Button
            OutlineBtn={true}
            text="VIA EMAIL FORM"
            icon={<MdOutlineEmail fontSize="24px" />}
          />
          {/* Create Form  */}

          <form onSubmit={onSubmit}>
            <div className={style.form_control}>
              <label htmlFor="name">Name</label>
              <input type="text" name="name" />
            </div>

            <div className={style.form_control}>
              <label htmlFor="email">E-Mail</label>
              <input type="email" name="email" />
            </div>

            <div className={style.form_control}>
              <label htmlFor="text">TEXT</label>
              <textarea type="text" name="text" rows="8" />
            </div>
            <div
              style={{ display: "flex", justifyContent: "end", width: "100%" }}
            >
              <Button OutlineBtn={false} text="Submit" />
            </div>
            <div>
              { Name  +  " " + Email + " "  + Text}
            </div>
          </form>
        </div>

        <div className={style.form_image}>
          <img src="/images/contact.svg" alt="contact_image" />
        </div>
      </section>
    </>
  );
};

export default ContactForm;
