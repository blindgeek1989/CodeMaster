'use strict';

const fastapiModule = {
  id: 'fastapi',
  title: 'FastAPI',
  description: 'FastAPI is a modern Python web framework for building APIs. It is fast, easy to learn, and automatically generates interactive API documentation. It uses Python type hints to validate data and power the automatic docs at /docs.',
  objectives: [
    'Understand what FastAPI is and how it compares to Flask and Django',
    'Create and run a FastAPI application with a basic endpoint',
    'Define path parameters and query parameters with type validation',
    'Accept and validate a request body using Pydantic models',
    'Return appropriate HTTP status codes and handle errors with HTTPException',
    'Build a complete CRUD API with in-memory storage',
  ],
  goals: [
    'Install FastAPI and Uvicorn and start a development server with auto-reload',
    'Create GET, POST, PUT, and DELETE endpoints for a resource',
    'Add path and query parameters with type annotations and validation constraints',
    'Define a Pydantic model with required and optional fields',
    'Use HTTPException to return a 404 when a resource is not found',
    'View and test your API in the automatic /docs interface',
  ],
  lessons: [
    {
      id: 'fastapi-1',
      title: 'Lesson 1: What Is FastAPI?',
      content: `FastAPI is a modern, high-performance Python web framework designed specifically for building APIs. It was created by Sebastián Ramírez and released in 2018. It is now one of the most popular Python frameworks alongside Flask and Django.

KEY STRENGTHS
  - Speed — one of the fastest Python frameworks, comparable to Node.js and Go
  - Automatic validation — Python type hints define the expected types; FastAPI enforces them
  - Automatic documentation — /docs (Swagger UI) and /redoc are generated for you at no extra cost
  - Modern Python — built on async/await and Python 3.6+ features
  - Standards-based — generates OpenAPI and JSON Schema automatically

HOW FASTAPI RELATES TO OTHER TOOLS
  FastAPI is built on two libraries:
    Starlette  — the ASGI web framework (handles HTTP, WebSockets, middleware)
    Pydantic   — data validation and parsing via Python type hints

  Flask and Django are WSGI frameworks. FastAPI is ASGI, which supports async code natively.

INSTALLATION
  You need two packages:
    pip install fastapi
    pip install uvicorn

  Uvicorn is an ASGI server that runs your FastAPI app.

YOUR FIRST APP
  Create a file called main.py:

  from fastapi import FastAPI

  app = FastAPI()

  @app.get("/")
  def read_root():
      return {"message": "Hello World"}

  Run it:
    uvicorn main:app --reload

  - main      — the filename (main.py)
  - app       — the FastAPI instance inside the file
  - --reload  — restart automatically when you save a file

  Open http://127.0.0.1:8000 to see your API response.
  Open http://127.0.0.1:8000/docs for the auto-generated Swagger UI.
  Open http://127.0.0.1:8000/redoc for the ReDoc documentation.

THE SWAGGER UI
  The /docs page lets you:
    - See every endpoint and its expected parameters
    - Send test requests directly from the browser
    - Inspect responses, headers, and status codes
  You get this for free — no extra configuration needed.

ASYNC SUPPORT
  FastAPI endpoints can be sync or async:
    def read_root():           — regular synchronous function
        return {"msg": "ok"}

    async def read_root():     — asynchronous function (use with await)
        return {"msg": "ok"}

  For most beginners, sync functions work fine. Use async when calling other async code (databases, HTTP clients).`,
      quiz: [
        {
          question: 'Which two libraries is FastAPI built on top of?',
          options: [
            'Flask and SQLAlchemy',
            'Django and Pydantic',
            'Starlette and Pydantic',
            'Uvicorn and SQLModel',
          ],
          answer: 2,
        },
        {
          question: 'What does the --reload flag do when running uvicorn?',
          options: [
            'It reloads the page in the browser automatically',
            'It resets the in-memory database on each request',
            'It restarts the server automatically whenever a source file changes',
            'It clears all cached responses on the next request',
          ],
          answer: 2,
        },
        {
          question: 'Where does FastAPI automatically generate interactive API documentation?',
          options: ['/api', '/swagger', '/docs', '/help'],
          answer: 2,
        },
        {
          question: 'What is the relationship between FastAPI and Uvicorn?',
          options: [
            'FastAPI is the ASGI server; Uvicorn is the web framework',
            'FastAPI is the web framework; Uvicorn is the ASGI server that runs it',
            'They are the same package — installed together',
            'Uvicorn is a database adapter used by FastAPI',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a minimal FastAPI application. Import FastAPI, create an app instance, and define a GET endpoint at the path "/" that returns {"message": "Hello World"}.',
        starterCode: `# Import FastAPI
from fastapi import FastAPI

# Create the FastAPI app instance
app = FastAPI()

# Define a GET endpoint at "/"
# It should return {"message": "Hello World"}`,
        solution: `from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello World"}`,
      },
    },
    {
      id: 'fastapi-2',
      title: 'Lesson 2: Path and Query Parameters',
      content: `Parameters let your endpoints accept dynamic input from the URL. FastAPI distinguishes between two kinds: path parameters embedded in the URL path, and query parameters appended after a ?.

PATH PARAMETERS
  Path parameters are part of the URL itself, defined by curly braces in the path:

  @app.get("/items/{item_id}")
  def get_item(item_id: int):
      return {"item_id": item_id}

  Request: GET /items/42
  Response: {"item_id": 42}

  FastAPI automatically converts the string from the URL to the declared type.
  If the user sends GET /items/abc, FastAPI returns a 422 Unprocessable Entity error automatically.

MULTIPLE PATH PARAMETERS
  @app.get("/users/{user_id}/items/{item_id}")
  def get_user_item(user_id: int, item_id: str):
      return {"user_id": user_id, "item_id": item_id}

QUERY PARAMETERS
  Any function parameter that is not in the path is treated as a query parameter:

  @app.get("/items")
  def list_items(skip: int = 0, limit: int = 10):
      return {"skip": skip, "limit": limit}

  Request: GET /items?skip=20&limit=5
  Response: {"skip": 20, "limit": 5}

  - skip and limit have default values (0 and 10), making them optional.
  - Without a default value, the parameter is required.

REQUIRED QUERY PARAMETERS
  @app.get("/search")
  def search(q: str):
      return {"query": q}

  GET /search            — 422 error (q is required)
  GET /search?q=python   — {"query": "python"}

OPTIONAL QUERY PARAMETERS WITH NONE
  from typing import Optional

  @app.get("/items/{item_id}")
  def get_item(item_id: int, detail: Optional[str] = None):
      if detail:
          return {"item_id": item_id, "detail": detail}
      return {"item_id": item_id}

  In Python 3.10+ you can write: detail: str | None = None

PARAMETER VALIDATION
  FastAPI uses Query() and Path() to add validation constraints:

  from fastapi import Query, Path

  @app.get("/items/{item_id}")
  def get_item(
      item_id: int = Path(ge=1),          — must be >= 1
      q: str = Query(min_length=3, max_length=50)  — length constraints
  ):
      return {"item_id": item_id, "q": q}

COMMON VALIDATION OPTIONS
  ge    — greater than or equal to
  gt    — greater than
  le    — less than or equal to
  lt    — less than
  min_length  — minimum string length
  max_length  — maximum string length
  regex / pattern  — must match a regular expression`,
      quiz: [
        {
          question: 'How do you define a path parameter called item_id in a FastAPI route?',
          options: [
            '@app.get("/items/:item_id")',
            '@app.get("/items/{item_id}")',
            '@app.get("/items/<item_id>")',
            '@app.get("/items/[item_id]")',
          ],
          answer: 1,
        },
        {
          question: 'What happens if a user sends GET /items/abc when the route expects item_id: int?',
          options: [
            'FastAPI converts "abc" to 0',
            'FastAPI raises a Python TypeError that crashes the server',
            'FastAPI automatically returns a 422 Unprocessable Entity error',
            'The request is silently ignored',
          ],
          answer: 2,
        },
        {
          question: 'How does FastAPI know whether a function parameter is a path parameter or a query parameter?',
          options: [
            'You must explicitly tag each one with @path or @query',
            'Parameters in the route path string are path params; all others are query params',
            'Parameters declared before *args are path params; the rest are query params',
            'All parameters are query params unless you use the Path() class',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Define a FastAPI GET endpoint at "/users/{user_id}" that takes user_id as an integer path parameter and an optional query parameter called active (boolean, defaults to True). Return both values in a dictionary.',
        starterCode: `from fastapi import FastAPI
from typing import Optional

app = FastAPI()

# Define GET /users/{user_id} with an optional query param "active" (bool, default True)
# Return {"user_id": user_id, "active": active}`,
        solution: `from fastapi import FastAPI
from typing import Optional

app = FastAPI()

@app.get("/users/{user_id}")
def get_user(user_id: int, active: bool = True):
    return {"user_id": user_id, "active": active}`,
      },
    },
    {
      id: 'fastapi-3',
      title: 'Lesson 3: Request Body with Pydantic',
      content: `When creating or updating a resource, the client sends data in the request body (usually JSON). FastAPI uses Pydantic models to define, validate, and parse that data automatically.

WHAT IS PYDANTIC?
  Pydantic is a Python library for data validation using type annotations. You define a class that inherits from BaseModel, and Pydantic enforces that all data matches the declared types.

DEFINING A PYDANTIC MODEL
  from pydantic import BaseModel

  class Item(BaseModel):
      name: str
      price: float
      in_stock: bool = True    — optional field with a default value

  When FastAPI receives a request body, it passes the JSON to this model.
  If the JSON does not match, FastAPI returns a 422 error automatically.

USING THE MODEL IN AN ENDPOINT
  @app.post("/items/")
  def create_item(item: Item):
      return item

  POST /items/ with body {"name": "Keyboard", "price": 49.99}
  Response: {"name": "Keyboard", "price": 49.99, "in_stock": true}

  FastAPI knows item is a request body (not a path/query param) because it is a Pydantic model.

ACCESSING MODEL FIELDS
  @app.post("/items/")
  def create_item(item: Item):
      return {
          "name":  item.name,
          "price": item.price,
          "total": item.price * 1.1,  — adding tax
      }

OPTIONAL FIELDS WITH NONE
  from typing import Optional

  class Item(BaseModel):
      name: str
      description: Optional[str] = None   — not required; defaults to None
      price: float
      tax: Optional[float] = None

COMBINING PATH, QUERY, AND BODY
  @app.put("/items/{item_id}")
  def update_item(item_id: int, item: Item, notify: bool = False):
      return {"item_id": item_id, "item": item, "notify": notify}

  FastAPI figures out each parameter's source automatically:
    item_id  — in the path, so it's a path parameter
    item     — a Pydantic model, so it's the request body
    notify   — not in the path and not a model, so it's a query parameter

CONVERTING TO DICT
  item.dict()     — returns the model as a Python dictionary
  item.model_dump()  — the new name in Pydantic v2 (both work in current FastAPI)

NESTED MODELS
  class Image(BaseModel):
      url: str
      alt: str

  class Product(BaseModel):
      name: str
      image: Image    — nested Pydantic model

  POST body: {"name": "Camera", "image": {"url": "/img/cam.jpg", "alt": "A camera"}}`,
      quiz: [
        {
          question: 'How does FastAPI know that a function parameter is a request body rather than a query parameter?',
          options: [
            'You must add @body decorator before the parameter',
            'The parameter name must start with "body_"',
            'The parameter type is a Pydantic BaseModel subclass',
            'You must pass it inside a Body() wrapper',
          ],
          answer: 2,
        },
        {
          question: 'What happens if the client sends a request body that does not match the Pydantic model\'s types?',
          options: [
            'FastAPI silently converts the data to the nearest matching type',
            'FastAPI raises a Python exception that crashes the server',
            'FastAPI automatically returns a 422 Unprocessable Entity error with details',
            'The endpoint receives None for all invalid fields',
          ],
          answer: 2,
        },
        {
          question: 'How do you declare an optional field with a default of None in a Pydantic model?',
          options: [
            'description: str?',
            'description: Optional[str] = None',
            'description: str = optional()',
            '@optional\ndescription: str',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Define a Pydantic model called Item with three fields: name (required string), price (required float), and description (optional string, defaults to None). Then write a POST endpoint at "/items/" that accepts an Item body and returns it.',
        starterCode: `from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

# Define the Item model with name, price, and optional description


# Define POST /items/ that accepts an Item body and returns it`,
        solution: `from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float
    description: Optional[str] = None

@app.post("/items/")
def create_item(item: Item):
    return item`,
      },
    },
    {
      id: 'fastapi-4',
      title: 'Lesson 4: Status Codes and Error Handling',
      content: `HTTP status codes tell the client what happened with its request. FastAPI makes it easy to set the right status code and raise errors when something goes wrong.

COMMON HTTP STATUS CODES
  2xx — Success
    200 OK            — the default for GET, PUT, DELETE
    201 Created       — a new resource was created (use for POST)
    204 No Content    — success but nothing to return (common for DELETE)

  4xx — Client Errors
    400 Bad Request   — the client sent invalid data
    401 Unauthorized  — not authenticated (no or invalid token)
    403 Forbidden     — authenticated but not allowed
    404 Not Found     — the resource does not exist
    422 Unprocessable Entity — validation error (FastAPI sends this automatically)

  5xx — Server Errors
    500 Internal Server Error — something went wrong on the server

SETTING A STATUS CODE ON SUCCESS
  from fastapi import FastAPI, status

  @app.post("/items/", status_code=status.HTTP_201_CREATED)
  def create_item(item: Item):
      return item

  Using status.HTTP_201_CREATED is better than the magic number 201 — it is self-documenting.

RAISING AN HTTPEXCEPTION
  from fastapi import HTTPException

  @app.get("/items/{item_id}")
  def get_item(item_id: int):
      if item_id not in items_db:
          raise HTTPException(status_code=404, detail="Item not found")
      return items_db[item_id]

  HTTPException takes:
    status_code  — the HTTP status code (integer)
    detail       — a string or object describing the error (sent as JSON)
    headers      — optional dict of response headers

RESPONSE MODEL
  You can declare the response type to filter output and power the docs:

  from typing import List

  class ItemOut(BaseModel):
      name: str
      price: float

  @app.get("/items/", response_model=List[ItemOut])
  def list_items():
      return all_items     — FastAPI filters to only ItemOut fields

JSONRESPONSE FOR CUSTOM RESPONSES
  from fastapi.responses import JSONResponse

  @app.get("/custom")
  def custom():
      return JSONResponse(
          content={"message": "ok"},
          status_code=200,
          headers={"X-Custom-Header": "value"},
      )

USING STATUS CONSTANTS
  Prefer the status module constants over raw numbers:
    status.HTTP_200_OK
    status.HTTP_201_CREATED
    status.HTTP_204_NO_CONTENT
    status.HTTP_400_BAD_REQUEST
    status.HTTP_401_UNAUTHORIZED
    status.HTTP_403_FORBIDDEN
    status.HTTP_404_NOT_FOUND
    status.HTTP_422_UNPROCESSABLE_ENTITY
    status.HTTP_500_INTERNAL_SERVER_ERROR`,
      quiz: [
        {
          question: 'Which HTTP status code should a POST endpoint return when it successfully creates a new resource?',
          options: ['200 OK', '201 Created', '204 No Content', '202 Accepted'],
          answer: 1,
        },
        {
          question: 'What does raising HTTPException(status_code=404, detail="Not found") do?',
          options: [
            'It logs the error and continues processing the request',
            'It immediately stops processing and returns a 404 response with the detail message as JSON',
            'It raises a Python exception that must be caught by a try/except block',
            'It redirects the client to a /404 page',
          ],
          answer: 1,
        },
        {
          question: 'What is the purpose of the response_model parameter on an endpoint?',
          options: [
            'It sets the Content-Type header of the response',
            'It declares the expected request body type',
            'It filters the response data to only include fields defined in the model',
            'It enables caching for that endpoint',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a FastAPI GET endpoint at "/items/{item_id}" that looks up item_id in a dictionary called items_db = {1: "Keyboard", 2: "Mouse"}. If the item exists, return it. If not, raise an HTTPException with status_code=404 and detail="Item not found".',
        starterCode: `from fastapi import FastAPI, HTTPException

app = FastAPI()
items_db = {1: "Keyboard", 2: "Mouse"}

# Define GET /items/{item_id}
# Return the item if found, raise 404 if not`,
        solution: `from fastapi import FastAPI, HTTPException

app = FastAPI()
items_db = {1: "Keyboard", 2: "Mouse"}

@app.get("/items/{item_id}")
def get_item(item_id: int):
    if item_id not in items_db:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"item_id": item_id, "name": items_db[item_id]}`,
      },
    },
    {
      id: 'fastapi-5',
      title: 'Lesson 5: Building a CRUD API',
      content: `CRUD stands for Create, Read, Update, Delete — the four fundamental operations on any resource. This lesson builds a complete, working CRUD API using all the FastAPI concepts you have learned.

THE RESOURCE: NOTES
  We will build an API for notes. Each note has an id, a title, and a body.

THE DATA MODEL
  from pydantic import BaseModel
  from typing import Optional

  class NoteCreate(BaseModel):
      title: str
      body: str

  class Note(BaseModel):
      id: int
      title: str
      body: str

  class NoteUpdate(BaseModel):
      title: Optional[str] = None
      body: Optional[str] = None

  Using separate models for input and output is good practice:
    NoteCreate  — what the client sends when creating
    Note        — what the server always returns (includes id)
    NoteUpdate  — partial updates (all fields optional)

IN-MEMORY STORAGE
  notes_db: dict[int, Note] = {}
  next_id = 1

THE FIVE ENDPOINTS

  1. List all notes — GET /notes
     @app.get("/notes", response_model=list[Note])
     def list_notes():
         return list(notes_db.values())

  2. Get one note — GET /notes/{note_id}
     @app.get("/notes/{note_id}", response_model=Note)
     def get_note(note_id: int):
         if note_id not in notes_db:
             raise HTTPException(status_code=404, detail="Note not found")
         return notes_db[note_id]

  3. Create a note — POST /notes
     @app.post("/notes", response_model=Note, status_code=201)
     def create_note(data: NoteCreate):
         global next_id
         note = Note(id=next_id, title=data.title, body=data.body)
         notes_db[next_id] = note
         next_id += 1
         return note

  4. Update a note — PUT /notes/{note_id}
     @app.put("/notes/{note_id}", response_model=Note)
     def update_note(note_id: int, data: NoteUpdate):
         if note_id not in notes_db:
             raise HTTPException(status_code=404, detail="Note not found")
         note = notes_db[note_id]
         if data.title is not None:
             note.title = data.title
         if data.body is not None:
             note.body = data.body
         return note

  5. Delete a note — DELETE /notes/{note_id}
     @app.delete("/notes/{note_id}", status_code=204)
     def delete_note(note_id: int):
         if note_id not in notes_db:
             raise HTTPException(status_code=404, detail="Note not found")
         del notes_db[note_id]

TESTING IN /DOCS
  Run the server and open http://127.0.0.1:8000/docs
  You can try all five endpoints right in the browser:
    POST a note → GET all notes → PUT to update → DELETE to remove

NEXT STEPS
  Real applications replace the in-memory dictionary with a database (PostgreSQL, SQLite).
  FastAPI works well with SQLAlchemy and SQLModel for database integration.`,
      quiz: [
        {
          question: 'What HTTP method and path is the conventional choice for creating a new resource called "notes"?',
          options: ['GET /notes/new', 'POST /notes', 'PUT /notes/create', 'PATCH /notes'],
          answer: 1,
        },
        {
          question: 'Why is it good practice to use separate Pydantic models for input (NoteCreate) and output (Note)?',
          options: [
            'It is a FastAPI requirement — you cannot use the same model for both',
            'It prevents the client from supplying the id (which the server assigns) and keeps input/output contracts clear',
            'It improves performance because Pydantic caches models separately',
            'It is only needed when the resource has more than five fields',
          ],
          answer: 1,
        },
        {
          question: 'What status code should a DELETE endpoint return when it successfully removes a resource with no body in the response?',
          options: ['200 OK', '201 Created', '204 No Content', '202 Accepted'],
          answer: 2,
        },
        {
          question: 'What is the purpose of response_model=list[Note] on a GET /notes endpoint?',
          options: [
            'It sets the number of notes to return',
            'It filters the response to only include fields defined in Note and powers the /docs schema',
            'It tells FastAPI to store notes as a list internally',
            'It enables automatic pagination for the endpoint',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a complete FastAPI CRUD endpoint for items. Define an Item model with id (int) and name (str). Create an in-memory dict called items_db. Write a POST /items endpoint that accepts name as a request body field, assigns an auto-incremented id, stores the item, and returns it with status 201.',
        starterCode: `from fastapi import FastAPI, status
from pydantic import BaseModel

app = FastAPI()
items_db = {}
next_id = 1

# Define ItemCreate (name: str) and Item (id: int, name: str) models

# POST /items — accept ItemCreate body, assign id, store, return Item with 201`,
        solution: `from fastapi import FastAPI, status
from pydantic import BaseModel

app = FastAPI()
items_db = {}
next_id = 1

class ItemCreate(BaseModel):
    name: str

class Item(BaseModel):
    id: int
    name: str

@app.post("/items", response_model=Item, status_code=status.HTTP_201_CREATED)
def create_item(data: ItemCreate):
    global next_id
    item = Item(id=next_id, name=data.name)
    items_db[next_id] = item
    next_id += 1
    return item`,
      },
    },
    {
      id: 'fastapi-6',
      title: 'Lesson 6: Dependency Injection and Middleware',
      content: `FastAPI has a powerful dependency injection system that keeps your code DRY (Do Not Repeat Yourself) and makes common tasks — like authentication, database sessions, and shared validation — easy to reuse across endpoints.

WHAT IS DEPENDENCY INJECTION?
  Instead of copying the same setup code into every endpoint, you define a dependency function once and FastAPI calls it automatically before the endpoint runs.

  from fastapi import Depends

  def common_params(skip: int = 0, limit: int = 10):
      return {"skip": skip, "limit": limit}

  @app.get("/items/")
  def list_items(params: dict = Depends(common_params)):
      return params

  GET /items/?skip=5&limit=20
  Response: {"skip": 5, "limit": 20}

DEPENDENCIES WITH CLASSES
  class PaginationParams:
      def __init__(self, page: int = 1, size: int = 10):
          self.offset = (page - 1) * size
          self.limit  = size

  @app.get("/notes/")
  def list_notes(pagination: PaginationParams = Depends()):
      return {"offset": pagination.offset, "limit": pagination.limit}

AUTHENTICATION WITH DEPENDENCIES
  A common pattern is to extract the current user from a token header:

  from fastapi import Header, HTTPException

  def get_current_user(x_api_key: str = Header()):
      if x_api_key != "secret":
          raise HTTPException(status_code=401, detail="Invalid API key")
      return {"user": "alice"}

  @app.get("/protected")
  def protected_route(user = Depends(get_current_user)):
      return {"message": f"Hello {user['user']}"}

MIDDLEWARE
  Middleware runs before every request and after every response — useful for logging, CORS, timing, and adding headers.

  from fastapi.middleware.cors import CORSMiddleware

  app.add_middleware(
      CORSMiddleware,
      allow_origins=["http://localhost:3000"],
      allow_methods=["*"],
      allow_headers=["*"],
  )

  CORS (Cross-Origin Resource Sharing) is required when your API is on a different domain than your frontend.

CUSTOM MIDDLEWARE
  from starlette.middleware.base import BaseHTTPMiddleware
  from starlette.requests import Request
  import time

  class TimingMiddleware(BaseHTTPMiddleware):
      async def dispatch(self, request: Request, call_next):
          start = time.time()
          response = await call_next(request)
          duration = time.time() - start
          response.headers["X-Process-Time"] = str(duration)
          return response

  app.add_middleware(TimingMiddleware)

BACKGROUND TASKS
  For work that should not block the response (sending emails, logging, cleanup):

  from fastapi import BackgroundTasks

  def send_email(email: str):
      print(f"Sending email to {email}...")

  @app.post("/signup")
  def signup(email: str, background_tasks: BackgroundTasks):
      background_tasks.add_task(send_email, email)
      return {"message": "Signed up! Email on the way."}`,
      quiz: [
        {
          question: 'What is the main purpose of FastAPI\'s dependency injection system?',
          options: [
            'To automatically generate database migrations',
            'To allow you to define reusable setup code that FastAPI calls automatically before each endpoint',
            'To inject Python packages into the runtime environment',
            'To replace Pydantic models for request validation',
          ],
          answer: 1,
        },
        {
          question: 'What does adding CORSMiddleware to a FastAPI app do?',
          options: [
            'It compresses all API responses to reduce bandwidth',
            'It enables browser-based JavaScript from other origins to call the API',
            'It adds authentication to every endpoint automatically',
            'It logs all incoming requests to a file',
          ],
          answer: 1,
        },
        {
          question: 'When should you use BackgroundTasks instead of running code directly in an endpoint?',
          options: [
            'When the work is very fast and should complete before the response is sent',
            'When the work is slow (like sending an email) and you do not want to make the client wait',
            'When the endpoint receives a file upload',
            'When you need to run code on a schedule rather than on each request',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a FastAPI dependency function called verify_token that reads an x_token header parameter. If the token does not equal "valid-token", raise an HTTPException with status 401 and detail "Invalid token". Then create a GET /secure endpoint that uses this dependency and returns {"message": "Access granted"}.',
        starterCode: `from fastapi import FastAPI, Depends, Header, HTTPException

app = FastAPI()

# Define verify_token dependency — reads x_token header, raises 401 if wrong


# Define GET /secure — requires verify_token, returns {"message": "Access granted"}`,
        solution: `from fastapi import FastAPI, Depends, Header, HTTPException

app = FastAPI()

def verify_token(x_token: str = Header()):
    if x_token != "valid-token":
        raise HTTPException(status_code=401, detail="Invalid token")

@app.get("/secure")
def secure_route(token=Depends(verify_token)):
    return {"message": "Access granted"}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = fastapiModule;
if (typeof window !== 'undefined') window.fastapiModule = fastapiModule;
