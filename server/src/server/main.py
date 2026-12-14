
from fastapi import FastAPI


app=FastAPI(
        title="HandyBuddy",
        description="Local first ai agent",
        version="0.0.1",)

@app.get("/")
def health_check():

    return{
        "status":"Healthy",
        "application":"HandyBuddy",
        "version":"0.0.1"
    }