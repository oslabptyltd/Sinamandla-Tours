from typing import Optional

from fastapi import FastAPI, HTTPException
import os
import smtplib
from email.message import EmailMessage

from dotenv import load_dotenv
from pydantic import BaseModel, EmailStr, Field
from fastapi.middleware.cors import CORSMiddleware 

load_dotenv()
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://sinamandla-tours.oslabptyltd.workers.dev/", "http://127.0.0.1:5500"],
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["Content-Type"],
    allow_credentials=True
)

class Enquiry(BaseModel):
    name: str = Field(min_length=3, max_length= 100)
    surname: str = Field(min_length=3, max_length= 100)
    email : EmailStr
    phoneNumber : str = Field(min_length=3, max_length=150)
    package : str = Field(min_length=3, max_length= 200)
    date : str = Field(min_length=3, max_length=100)
    numberOfTravelers : int = Field(max=100)
    budget : float = Field(gt=1)
    notes : Optional[str] = None

@app.post("/enquiry")
async def getName(enquiry:Enquiry):

    msg = EmailMessage()
    msg["Subject"] = f"New enquiry from {enquiry.name} {enquiry.surname}"
    msg["From"] = os.getenv("EMAIL_ADDRESS")
    msg["To"] = os.getenv("RECIEVER_EMAIL")
    msg["Reply-To"] = enquiry.email

    notes = (enquiry.notes or "").strip() or "No additional notes"

    msg.set_content(
        f"Good day Mandlenkosi Express Tours,\n\n"
        f"I would like to enquire about the following:\n\n"
        f"Package: {enquiry.package}\n"
        f"Date: {enquiry.date}\n"
        f"Number of travellers: {enquiry.numberOfTravelers}\n"
        f"Budget range: R{enquiry.budget}\n"
        f"Phone number: {enquiry.phoneNumber}\n\n"
        f"Notes:\n{notes}\n\n"

        "Kind Regards"
    )

    try:
        with smtplib.SMTP("smtp.gmail.com", 587, local_hostname="localhost", timeout=30) as server:
            server.starttls()
            server.login(os.getenv("EMAIL_ADDRESS"), os.getenv("EMAIL_APP_PASSWORD"))
            server.send_message(msg)

            return{"message": "enquiry successfully sent"}
    except (smtplib.SMTPException, OSError) as e:
        print(f"Email error: {type(e).__name__}: {e}")
        raise HTTPException(status_code=500, detail="Could not send enquiry")