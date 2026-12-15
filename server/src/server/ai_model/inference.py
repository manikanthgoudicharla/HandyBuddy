from server.ai_model.modelmanager import model_manger


def generateResponse(message:str):

    model=model_manger.getModel()

    response=model.create_chat_completion(
        messages=[
                    {
                        "role": "system",
                        "content": "You are HandyBuddy, a helpful personal AI assistant.",
                    },
                    {
                        "role": "user",
                        "content": message,
                    },
                ],
            max_tokens=512,
            temperature=0.7,)
    
    return response['choices'][0]['message']['content']
