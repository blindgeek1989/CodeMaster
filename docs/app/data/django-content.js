'use strict';

const djangoModule = {
  id: 'django',
  title: 'Django',
  description: 'Django is a batteries-included Python web framework. It provides everything you need out of the box: ORM, admin panel, authentication, URL routing, templating, and form handling. It follows the MTV pattern (Model-Template-View).',
  objectives: [
    'Understand Django\'s MTV architecture and batteries-included philosophy',
    'Create a Django project and application from the command line',
    'Define database models using Django\'s ORM and run migrations',
    'Write function-based views that handle GET and POST requests',
    'Route URLs to views using path() and include()',
    'Build templates with Django\'s template language and inheritance',
    'Create and validate forms with forms.Form and forms.ModelForm',
    'Save form data to the database with form.save()',
  ],
  goals: [
    'Start a new Django project and development server in under two minutes',
    'Create an app, define a model, and migrate it to the database',
    'Write a view that queries the database and passes results to a template',
    'Build a URL pattern that captures an integer primary key',
    'Render a ModelForm in a template and handle the POST submission',
    'Use {% extends %} and {% block %} to share a base template',
    'Filter a QuerySet by a field value and display the results',
    'Protect a form submission from CSRF attacks with {% csrf_token %}',
  ],
  lessons: [
    {
      id: 'django-1',
      title: 'Lesson 1: What Is Django?',
      content: `Django is a free, open-source web framework written in Python. It was created in 2003 by journalists at a newspaper company who needed to build database-driven websites quickly. Django emphasises rapid development and clean, pragmatic design.

BATTERIES-INCLUDED PHILOSOPHY
Django ships with everything a web application needs built in:
  - ORM (Object-Relational Mapper) — query your database with Python code
  - Admin panel — auto-generated interface to manage your data
  - Authentication — user registration, login, passwords, permissions
  - URL routing — map URL patterns to Python functions
  - Template engine — render HTML with dynamic data
  - Form handling — validate and process user input
  - Security — CSRF protection, SQL injection prevention, XSS protection

You do not need to install separate packages for these features. That is what "batteries included" means.

THE MTV PATTERN
Django organises code into three layers:
  Model     — defines the data structure and communicates with the database
  Template  — the HTML file that displays data to the user
  View      — the Python function that receives a request, queries the Model, and passes data to the Template

This is similar to MVC (Model-View-Controller) used by other frameworks. Django calls the controller layer a "view" and the view layer a "template."

WHO USES DJANGO
  - Instagram — powers one of the world's largest social networks
  - Pinterest — built the early platform on Django
  - Disqus — comment platform serving billions of requests
  - Mozilla — the Firefox website and add-ons marketplace
  - Washington Post — news publishing system

INSTALLING DJANGO
  pip install django
  django-admin --version

CREATING A PROJECT
  django-admin startproject mysite
  cd mysite
  python manage.py runserver

After running these three commands you will have a running web server at http://127.0.0.1:8000/

PROJECT VS APP
A Django project is the whole website. An app is a self-contained piece of functionality within it.
  - Project: mysite/ (one per website)
  - App: articles/, users/, payments/ (many per project)

Create an app:
  python manage.py startapp articles`,
      quiz: [
        {
          question: 'What does "batteries included" mean when describing Django?',
          options: [
            'Django runs on battery-powered devices without a power outlet',
            'Django ships with an ORM, admin, auth, routing, and templating built in — no extra packages needed',
            'Django automatically installs all Python packages your project needs',
            'Django includes a built-in database that does not need configuration',
          ],
          answer: 1,
        },
        {
          question: 'In Django\'s MTV pattern, which layer receives the HTTP request and decides what to do with it?',
          options: ['Model', 'Template', 'View', 'URL router'],
          answer: 2,
        },
        {
          question: 'What is the difference between a Django project and a Django app?',
          options: [
            'A project is the Python file; an app is the HTML file',
            'A project is the whole website; an app is a self-contained piece of functionality within it',
            'A project is deployed to production; an app is only used during development',
            'There is no difference — the terms are interchangeable',
          ],
          answer: 1,
        },
        {
          question: 'Which command starts a Django development server?',
          options: [
            'django-admin startserver',
            'python manage.py startapp',
            'python manage.py runserver',
            'python server.py start',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write the two shell commands needed to create a new Django project called "notesapp" and start the development server. Put each command on its own line.',
        starterCode: '# Command 1: create the project\n\n# Command 2: start the server\n',
        solution: 'django-admin startproject notesapp\npython manage.py runserver',
      },
    },
    {
      id: 'django-2',
      title: 'Lesson 2: Project Structure',
      content: `After running django-admin startproject mysite you get this file layout:

PROJECT LAYOUT
  mysite/           — outer container directory (can be renamed)
    manage.py         — command-line utility for administrative tasks
    mysite/           — the actual Python package for your project
      __init__.py       — marks this directory as a Python package
      settings.py       — all configuration for the project
      urls.py           — the URL declarations for the project
      asgi.py           — entry point for ASGI-compatible web servers
      wsgi.py           — entry point for WSGI-compatible web servers

After creating an app with python manage.py startapp articles:
  articles/
    migrations/       — auto-generated database migration files
    __init__.py
    admin.py          — register models for the admin panel
    apps.py           — app configuration class
    models.py         — define your database tables here
    tests.py          — write your unit tests here
    views.py          — write your view functions here

SETTINGS.PY — KEY SETTINGS
  INSTALLED_APPS — list of apps active in this project
    You must add your app here: 'articles.apps.ArticlesConfig'

  DATABASES — database connection settings
    Default uses SQLite (great for development):
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }
    For PostgreSQL: change ENGINE to 'django.db.backends.postgresql'

  TEMPLATES — where Django looks for HTML files
    'DIRS': [] means look inside each app's templates/ subdirectory

  DEBUG — set to False in production
  ALLOWED_HOSTS — list of domains your site can serve
  SECRET_KEY — a long random string used for security (never commit it to git)

URLS.PY — URL ROUTING
  from django.urls import path, include
  urlpatterns = [
      path('admin/', admin.site.urls),
      path('articles/', include('articles.urls')),
  ]

The root urls.py delegates to each app's own urls.py using include().

MANAGE.PY COMMANDS
  python manage.py runserver        — start development server
  python manage.py startapp name    — create a new app
  python manage.py makemigrations   — generate migration files from model changes
  python manage.py migrate          — apply migrations to the database
  python manage.py createsuperuser  — create an admin user
  python manage.py shell            — open a Python shell with Django loaded
  python manage.py test             — run tests`,
      quiz: [
        {
          question: 'Where do you define your database table structure in a Django app?',
          options: ['settings.py', 'urls.py', 'models.py', 'admin.py'],
          answer: 2,
        },
        {
          question: 'What must you do in settings.py before Django recognises your new app?',
          options: [
            'Add the app name to DATABASES',
            'Add the app to INSTALLED_APPS',
            'Import the app in manage.py',
            'Create a templates/ folder in the project root',
          ],
          answer: 1,
        },
        {
          question: 'What does python manage.py migrate do?',
          options: [
            'Creates new migration files from your model changes',
            'Moves your project to a production server',
            'Applies pending migration files to the database, creating or altering tables',
            'Imports data from a CSV file into the database',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write the INSTALLED_APPS setting that includes Django\'s built-in apps plus your new "articles" app. Use the standard app config class path: articles.apps.ArticlesConfig',
        starterCode: "INSTALLED_APPS = [\n    'django.contrib.admin',\n    'django.contrib.auth',\n    'django.contrib.contenttypes',\n    'django.contrib.sessions',\n    'django.contrib.messages',\n    'django.contrib.staticfiles',\n    # Add your app here\n]",
        solution: "INSTALLED_APPS = [\n    'django.contrib.admin',\n    'django.contrib.auth',\n    'django.contrib.contenttypes',\n    'django.contrib.sessions',\n    'django.contrib.messages',\n    'django.contrib.staticfiles',\n    'articles.apps.ArticlesConfig',\n]",
      },
    },
    {
      id: 'django-3',
      title: 'Lesson 3: Models and the ORM',
      content: `A Django model is a Python class that describes one database table. Each attribute of the class maps to a column in that table.

DEFINING A MODEL
  from django.db import models

  class Article(models.Model):
      title = models.CharField(max_length=200)
      body  = models.TextField()
      published = models.BooleanField(default=False)
      created_at = models.DateTimeField(auto_now_add=True)
      updated_at = models.DateTimeField(auto_now=True)

      class Meta:
          ordering = ['-created_at']

      def __str__(self):
          return self.title

FIELD TYPES
  CharField(max_length=n)   — short text with a maximum length (required)
  TextField()               — long text with no maximum length
  IntegerField()            — whole number
  FloatField()              — decimal number
  BooleanField()            — True or False
  DateTimeField()           — date and time
    auto_now_add=True         — set once when the record is created
    auto_now=True             — updated every time the record is saved
  ForeignKey(Model, on_delete=CASCADE) — many-to-one relationship

THE META CLASS
  class Meta:
      ordering = ['-created_at']  — newest first by default
      verbose_name = 'article'    — name shown in the admin
      db_table = 'my_articles'    — override the database table name

RUNNING MIGRATIONS
  1. python manage.py makemigrations   — creates 0001_initial.py in migrations/
  2. python manage.py migrate          — applies the migration, creates the table

QUERYING WITH THE ORM
Open the Django shell: python manage.py shell

  from articles.models import Article

  # Create
  a = Article(title="Hello", body="World")
  a.save()
  # Or in one step:
  Article.objects.create(title="Hello", body="World")

  # Read all
  Article.objects.all()

  # Filter
  Article.objects.filter(published=True)
  Article.objects.filter(title__contains="Django")

  # Get one record (raises DoesNotExist if not found)
  Article.objects.get(id=1)

  # Update
  a = Article.objects.get(id=1)
  a.title = "Updated Title"
  a.save()

  # Delete
  a.delete()

RELATIONSHIPS
  class Comment(models.Model):
      article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name='comments')
      text = models.TextField()

  # Accessing related objects
  article.comments.all()      — all comments for an article
  comment.article             — the article this comment belongs to`,
      quiz: [
        {
          question: 'What field type would you use for a short text field like a username (max 150 characters)?',
          options: ['TextField()', 'CharField(max_length=150)', 'ShortField(size=150)', 'StringField(max=150)'],
          answer: 1,
        },
        {
          question: 'You change a model and run makemigrations. What must you do next to apply the changes to the database?',
          options: [
            'Restart the development server',
            'Run python manage.py migrate',
            'Delete db.sqlite3 and start over',
            'Run python manage.py syncdb',
          ],
          answer: 1,
        },
        {
          question: 'Which QuerySet method raises a DoesNotExist exception if no matching record is found?',
          options: ['filter()', 'all()', 'get()', 'first()'],
          answer: 2,
        },
        {
          question: 'What does auto_now_add=True do on a DateTimeField?',
          options: [
            'Automatically updates the field every time the record is saved',
            'Sets the field to the current date and time only when the record is first created',
            'Automatically deletes records after a set time',
            'Adds the current time to whatever value is already stored',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a complete Django model for a Note. It should have: a title field (CharField, max 200 characters), a body field (TextField), and a created_at field (DateTimeField that sets itself when the note is created). Include a __str__ method that returns the title.',
        starterCode: 'from django.db import models\n\nclass Note(models.Model):\n    # Add your fields here\n\n    def __str__(self):\n        # Return the title\n        pass',
        solution: 'from django.db import models\n\nclass Note(models.Model):\n    title = models.CharField(max_length=200)\n    body = models.TextField()\n    created_at = models.DateTimeField(auto_now_add=True)\n\n    def __str__(self):\n        return self.title',
      },
    },
    {
      id: 'django-4',
      title: 'Lesson 4: Views and URLs',
      content: `A Django view is a Python function that takes a web request and returns a web response. The URL router connects incoming URLs to the right view function.

FUNCTION-BASED VIEWS
  from django.http import HttpResponse
  from django.shortcuts import render, redirect, get_object_or_404
  from .models import Article

  def article_list(request):
      articles = Article.objects.all()
      return render(request, 'articles/list.html', {'articles': articles})

  def article_detail(request, pk):
      article = get_object_or_404(Article, pk=pk)
      return render(request, 'articles/detail.html', {'article': article})

THE REQUEST OBJECT
  request.method      — 'GET' or 'POST'
  request.GET         — QueryDict of GET parameters
  request.POST        — QueryDict of POST parameters
  request.user        — the logged-in user (or AnonymousUser)
  request.path        — the URL path, e.g. '/articles/5/'

RESPONSE HELPERS
  HttpResponse("Hello")                     — plain text response
  render(request, 'template.html', context) — renders a template with data
  redirect('/articles/')                    — redirects to another URL
  redirect('article-list')                  — redirects using a URL name
  get_object_or_404(Model, pk=pk)           — returns object or 404 response

URL PATTERNS
In your app's urls.py:
  from django.urls import path
  from . import views

  app_name = 'articles'

  urlpatterns = [
      path('', views.article_list, name='article-list'),
      path('<int:pk>/', views.article_detail, name='article-detail'),
      path('<int:pk>/edit/', views.article_edit, name='article-edit'),
      path('new/', views.article_create, name='article-create'),
  ]

URL CONVERTERS
  <int:pk>    — matches a whole number (integer)
  <str:slug>  — matches any non-empty string
  <slug:slug> — matches slug strings (letters, numbers, hyphens, underscores)
  <uuid:id>   — matches a UUID

In the root urls.py, wire in your app:
  from django.urls import path, include
  urlpatterns = [
      path('articles/', include('articles.urls')),
  ]

HANDLING POST REQUESTS
  def article_create(request):
      if request.method == 'POST':
          title = request.POST.get('title')
          body  = request.POST.get('body')
          Article.objects.create(title=title, body=body)
          return redirect('articles:article-list')
      return render(request, 'articles/create.html')`,
      quiz: [
        {
          question: 'What does get_object_or_404(Article, pk=pk) do when no Article with that pk exists?',
          options: [
            'Returns None',
            'Raises a Python AttributeError',
            'Returns an Http404 response with a 404 status code',
            'Creates a new Article with that pk',
          ],
          answer: 2,
        },
        {
          question: 'In a URL pattern path("<int:pk>/", ...), what does <int:pk> do?',
          options: [
            'Requires the URL to end with a question mark',
            'Captures a whole number from the URL and passes it to the view as a keyword argument named pk',
            'Specifies the primary key to look up automatically without calling any view',
            'Restricts access to users with pk-level permissions',
          ],
          answer: 1,
        },
        {
          question: 'Which function renders an HTML template and returns it as an HttpResponse?',
          options: ['HttpResponse()', 'redirect()', 'render()', 'get_object_or_404()'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Django view function called note_list that fetches all Note objects from the database and returns them as a JSON list of titles. Use HttpResponse and json.dumps. Import json at the top.',
        starterCode: 'import json\nfrom django.http import HttpResponse\nfrom .models import Note\n\ndef note_list(request):\n    # Fetch all notes\n    # Build a list of titles\n    # Return as JSON\n    pass',
        solution: 'import json\nfrom django.http import HttpResponse\nfrom .models import Note\n\ndef note_list(request):\n    notes = Note.objects.all()\n    titles = [note.title for note in notes]\n    return HttpResponse(json.dumps(titles), content_type="application/json")',
      },
    },
    {
      id: 'django-5',
      title: 'Lesson 5: Templates',
      content: `Django's template language lets you embed dynamic data inside HTML files. Templates live in a templates/ subdirectory inside each app.

TEMPLATE FILE LOCATION
  articles/
    templates/
      articles/
        list.html
        detail.html

The double-nesting (articles/templates/articles/) is a Django convention to prevent name collisions between apps.

TEMPLATE SYNTAX — VARIABLES
  {{ variable }}          — outputs the value of a variable
  {{ article.title }}     — attribute access
  {{ articles|length }}   — apply a filter
  {{ name|upper }}        — built-in upper filter
  {{ date|date:"Y-m-d" }} — format a date

TEMPLATE SYNTAX — TAGS
  {% tag %}  — logic tags (not output by themselves)

  FOR LOOP
  {% for article in articles %}
    <li>{{ article.title }}</li>
  {% empty %}
    <li>No articles yet.</li>
  {% endfor %}

  IF / ELIF / ELSE
  {% if article.published %}
    <span>Published</span>
  {% elif article.draft %}
    <span>Draft</span>
  {% else %}
    <span>Unknown</span>
  {% endif %}

  URL TAG
  <a href="{% url 'articles:article-detail' article.pk %}">Read more</a>

TEMPLATE INHERITANCE
Create a base template (templates/base.html):
  <!DOCTYPE html>
  <html lang="en">
  <head><title>{% block title %}My Site{% endblock %}</title></head>
  <body>
    <nav>...</nav>
    {% block content %}{% endblock %}
  </body>
  </html>

Extend it in a child template:
  {% extends "base.html" %}

  {% block title %}Article List{% endblock %}

  {% block content %}
    <h1>All Articles</h1>
    {% for article in articles %}
      <p>{{ article.title }}</p>
    {% endfor %}
  {% endblock %}

Rules:
  - {% extends %} must be the FIRST tag in the file
  - Child templates can only output content inside {% block %} tags
  - {% block %} tags in the base define placeholders the child fills

CSRF TOKEN
Every form that submits data via POST must include the CSRF token to prevent cross-site request forgery attacks:
  <form method="post" action="{% url 'articles:article-create' %}">
    {% csrf_token %}
    <input type="text" name="title">
    <button type="submit">Save</button>
  </form>

Django will reject any POST request without a valid CSRF token with a 403 Forbidden error.`,
      quiz: [
        {
          question: 'Which template tag is used to loop over a list of objects?',
          options: ['{% loop %}...{% endloop %}', '{% for item in list %}...{% endfor %}', '{% each item in list %}...{% endeach %}', '{{ list|foreach }}'],
          answer: 1,
        },
        {
          question: 'You have {% extends "base.html" %} in a child template. Where must this tag appear?',
          options: [
            'At the bottom of the file, after all blocks',
            'Anywhere — position does not matter',
            'As the very first tag in the file',
            'Inside the first {% block %} tag',
          ],
          answer: 2,
        },
        {
          question: 'Why must every POST form include {% csrf_token %}?',
          options: [
            'Without it, the form fields will not display correctly',
            'It prevents cross-site request forgery attacks by verifying the form was submitted from your own site',
            'It automatically encrypts the form data before sending',
            'Django requires it for forms to work in production but not in development',
          ],
          answer: 1,
        },
        {
          question: 'What does {% url "articles:article-detail" article.pk %} output?',
          options: [
            'The title of the article',
            'The URL path for that view, with the pk substituted in',
            'A clickable hyperlink element',
            'An error because pk must be passed as a query string',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Django template snippet that extends "base.html", fills in the "title" block with "My Notes", and fills in the "content" block with an unordered list of note titles using a for loop. The view passes a context variable called "notes".',
        starterCode: '{# Extend base.html here #}\n\n{# Override the title block #}\n\n{# Override the content block with a for loop #}',
        solution: '{% extends "base.html" %}\n\n{% block title %}My Notes{% endblock %}\n\n{% block content %}\n<ul>\n  {% for note in notes %}\n    <li>{{ note.title }}</li>\n  {% empty %}\n    <li>No notes yet.</li>\n  {% endfor %}\n</ul>\n{% endblock %}',
      },
    },
    {
      id: 'django-6',
      title: 'Lesson 6: Forms and Validation',
      content: `Django forms handle the full lifecycle of user input: rendering form fields as HTML, validating the submitted data, and reporting errors back to the user.

TWO TYPES OF FORMS
  forms.Form       — a standalone form not tied to a specific model
  forms.ModelForm  — a form generated automatically from a model

USING forms.Form
  from django import forms

  class ContactForm(forms.Form):
      name  = forms.CharField(max_length=100)
      email = forms.EmailField()
      message = forms.CharField(widget=forms.Textarea)

USING forms.ModelForm
  from django import forms
  from .models import Article

  class ArticleForm(forms.ModelForm):
      class Meta:
          model = Article
          fields = ['title', 'body', 'published']
          # Or exclude specific fields:
          # exclude = ['created_at']

ModelForm automatically creates fields that match the model — no need to redefine them.

HANDLING A FORM IN A VIEW
  def article_create(request):
      if request.method == 'POST':
          form = ArticleForm(request.POST)
          if form.is_valid():
              form.save()
              return redirect('articles:article-list')
      else:
          form = ArticleForm()
      return render(request, 'articles/create.html', {'form': form})

The pattern is always the same:
  1. If POST: bind the form to request.POST data
  2. Call form.is_valid() — this runs all validators
  3. If valid: access form.cleaned_data or call form.save()
  4. If invalid or GET: render the form (with errors if any)

FORM VALIDATION
  form.is_valid()           — returns True if all fields pass validation
  form.cleaned_data         — dict of validated, type-converted values
  form.errors               — dict of field → list of error messages
  form.cleaned_data['name'] — access a specific cleaned value

RENDERING A FORM IN A TEMPLATE
  <form method="post">
    {% csrf_token %}
    {{ form.as_p }}       — render all fields wrapped in <p> tags
    {{ form.as_ul }}      — render as <li> elements
    {{ form.as_table }}   — render as table rows
    <button type="submit">Save</button>
  </form>

For more control, render individual fields:
  {{ form.title.label_tag }}
  {{ form.title }}
  {{ form.title.errors }}

CUSTOM VALIDATORS
  def validate_no_profanity(value):
      if 'badword' in value.lower():
          raise forms.ValidationError("Please keep content clean.")

  class ArticleForm(forms.ModelForm):
      title = forms.CharField(validators=[validate_no_profanity])
      class Meta:
          model = Article
          fields = ['title', 'body']

EDITING AN EXISTING RECORD
  def article_edit(request, pk):
      article = get_object_or_404(Article, pk=pk)
      if request.method == 'POST':
          form = ArticleForm(request.POST, instance=article)
          if form.is_valid():
              form.save()
              return redirect('articles:article-detail', pk=pk)
      else:
          form = ArticleForm(instance=article)
      return render(request, 'articles/edit.html', {'form': form})

Passing instance=article pre-fills the form and updates that record when saved.`,
      quiz: [
        {
          question: 'What is the main advantage of forms.ModelForm over forms.Form?',
          options: [
            'ModelForm is faster because it skips validation',
            'ModelForm automatically generates fields from a model so you do not have to define them twice',
            'ModelForm allows multiple files to be uploaded at once',
            'ModelForm renders forms with better styling by default',
          ],
          answer: 1,
        },
        {
          question: 'What does form.is_valid() do when it returns True?',
          options: [
            'It saves the data to the database immediately',
            'It means the submitted data has passed all validators and is available in form.cleaned_data',
            'It means the form has been rendered to the page correctly',
            'It redirects the user to the success page automatically',
          ],
          answer: 1,
        },
        {
          question: 'You are editing an existing Article. How do you pre-fill the form with its current data?',
          options: [
            'Pass the article as the first argument: ArticleForm(article)',
            'Pass instance=article when constructing the form: ArticleForm(request.POST, instance=article)',
            'Call form.populate(article) after constructing it',
            'Pass the article pk in the form action URL only',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a ModelForm called NoteForm for the Note model. It should include the "title" and "body" fields. Write it completely including the import and the Meta class.',
        starterCode: 'from django import forms\nfrom .models import Note\n\nclass NoteForm(forms.ModelForm):\n    # Add the Meta class here\n    pass',
        solution: 'from django import forms\nfrom .models import Note\n\nclass NoteForm(forms.ModelForm):\n    class Meta:\n        model = Note\n        fields = [\'title\', \'body\']',
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = djangoModule;
if (typeof window !== 'undefined') window.djangoModule = djangoModule;
