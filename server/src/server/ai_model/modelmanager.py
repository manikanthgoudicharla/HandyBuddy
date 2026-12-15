from llama_cpp import Llama


MODEL_PATH="models/qwen2.5-1.5b-instruct-q5_k_m.gguf"

class modelManager():
    
    def __init__(self):
        self.model=None

    def loadModel(self):
        if self.model is not None:
            return
        self.model=Llama(
            model_path=MODEL_PATH,
            n_ctx=2048,
            verbose=False
        )

    def getModel(self):
        if self.model is None:
            raise RuntimeError("Model is not loaded")
        return self.model
    
    def unloadModel(self):
        if self.model is not None:
            self.model.close()
            self.model = None

model_manger=modelManager()