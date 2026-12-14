
from fastapi import FastAPI
from server.api.router import mainRouter

app=FastAPI(
        title="HandyBuddy",
        description="Local first ai agent",
        version="0.0.1",)

app.include_router(mainRouter)

@app.get("/")
def health_check():

    return{
        "status":"Healthy",
        "application":"HandyBuddy",
        "version":"0.0.1"
    }