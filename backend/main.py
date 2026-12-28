import json
from typing import Optional
from fastapi import FastAPI, HTTPException
import os
from email.message import EmailMessage

from dotenv import load_dotenv
from pydantic import BaseModel, EmailStr, Field
from fastapi.middleware.cors import CORSMiddleware
import urllib 
import urllib.error
import urllib.request

load_dotenv()
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://sinamandla-tours.oslabptyltd.workers.dev", "http://127.0.0.1:5500"],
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
def getName(enquiry: Enquiry):

    notes = (enquiry.notes or "").strip() or "No additional notes"

    body = (
        f"Good day Mandlenkosi Express Tours,\n\n"
        f"I would like to enquire about the following:\n\n"
        f"Package: {enquiry.package}\n"
        f"Date: {enquiry.date}\n"
        f"Number of travellers: {enquiry.numberOfTravelers}\n"
        f"Budget range: R{enquiry.budget}\n"
        f"Phone number: {enquiry.phoneNumber}\n\n"
        f"Notes:\n{notes}\n\n"
        f"Kind Regards\n{enquiry.name} {enquiry.surname}"
    )

    payload = {
        "sender": {"name": "Sinamandla Tours", "email": os.getenv("EMAIL_ADDRESS")},
        "to": [{"email": os.getenv("RECIEVER_EMAIL") or os.getenv("RECIEVER_EMAI")}],
        "replyTo": {"email": str(enquiry.email)},
        "subject": f"New enquiry from {enquiry.name} {enquiry.surname}",
        "textContent": body,
    }

    try:
        request = urllib.request.Request(
            "https://api.brevo.com/v3/smtp/email",
            data=json.dumps(payload).encode(),
            headers={
                "api-key": os.getenv("BREVO_API_KEY"),
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            method="POST",
        )
        with urllib.request.urlopen(request, timeout=30):
            return {"message": "enquiry successfully sent"}

    except urllib.error.HTTPError as e:
        print(f"Brevo error {e.code}: {e.read().decode()}")
        raise HTTPException(status_code=500, detail="Could not send enquiry")
    except OSError as e:
        print(f"Email error: {type(e).__name__}: {e}")
        raise HTTPException(status_code=500, detail="Could not send enquiry")