// Follow-up lessons: OOP depth, the data skills needed for ML, and web framework entry points.
// Guided examples need optional packages or multiple project files; the local runner is for standalone examples.
export const pythonExtendedLessons = [
  {
    id: 11, title: 'Object state belongs to an instance', topic: 'OOP · instance versus class',
    idea: 'Each object can have its own instance values. A class value is shared as a default for all objects. Use instance values for a student’s name or score.',
    code: `class Student:
    school = "RVCE"

    def __init__(self, name):
        self.name = name

first = Student("Asha")
second = Student("Ravi")
print(first.name)
print(second.name)
print(first.school)`,
    output: 'Asha\nRavi\nRVCE',
    why: 'The two names belong to different objects. school is defined on the class, so both objects can read it.',
    tryThis: 'Change second.name. Check that first.name stays the same. Then add a shared class label.',
    check: 'Does changing second.name change first.name? Answer yes or no.', answer: 'no', hint: 'Each Student has its own name.'
  },
  {
    id: 12, title: 'Protect an object’s rules', topic: 'OOP · encapsulation',
    idea: 'Encapsulation keeps operations beside the data they control. A property can validate changes so a balance never becomes negative.',
    code: `class Account:
    def __init__(self, balance):
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    def withdraw(self, amount):
        if amount <= 0 or amount > self._balance:
            return False
        self._balance -= amount
        return True

account = Account(20)
print(account.withdraw(7))
print(account.balance)`,
    output: 'True\n13',
    why: 'withdraw checks the rule before changing _balance. The property lets callers read balance without assigning to it directly.',
    tryThis: 'Try to withdraw 30. Explain why the balance remains 20.',
    check: 'After withdrawing 7 from 20, what is the balance?', answer: '13', hint: 'Subtract only after validation.'
  },
  {
    id: 13, title: 'Build objects from smaller objects', topic: 'OOP · composition',
    idea: 'Composition means one object contains or uses another. A Library has Book objects. This often keeps code simpler than inheritance.',
    code: `class Book:
    def __init__(self, title):
        self.title = title

class Library:
    def __init__(self):
        self.books = []

    def add(self, book):
        self.books.append(book)

library = Library()
library.add(Book("Python Basics"))
print(library.books[0].title)`,
    output: 'Python Basics',
    why: 'A Library contains a list of Book objects. It delegates book information to each Book.',
    tryThis: 'Add a second book and print both titles with a loop.',
    check: 'Does a Library have Books or is a Library a Book?', answer: 'have', hint: 'Composition is a has-a relationship.'
  },
  {
    id: 14, title: 'Extend a useful type', topic: 'OOP · inheritance',
    idea: 'Inheritance expresses an is-a relationship. A SavingsAccount is an Account and can reuse its behavior. super() calls the parent setup.',
    code: `class Account:
    def __init__(self, balance):
        self.balance = balance

class SavingsAccount(Account):
    def __init__(self, balance, rate):
        super().__init__(balance)
        self.rate = rate

    def yearly_interest(self):
        return self.balance * self.rate

account = SavingsAccount(100, 0.05)
print(account.yearly_interest())`,
    output: '5.0',
    why: 'The child inherits balance setup from Account, then adds rate and its own interest method.',
    tryThis: 'Change the balance to 200. Then explain what super().__init__ does.',
    check: 'What keyword calls the parent implementation?', answer: 'super', hint: 'It is followed by parentheses.'
  },
  {
    id: 15, title: 'Same action, different objects', topic: 'OOP · polymorphism',
    idea: 'Polymorphism lets different objects answer the same method call in their own way. Code using them can depend on the shared behavior.',
    code: `class Circle:
    def area(self):
        return 3.14 * 2 * 2

class Square:
    def area(self):
        return 3 * 3

for shape in [Circle(), Square()]:
    print(shape.area())`,
    output: '12.56\n9',
    why: 'The loop calls area() twice. Python uses the method belonging to each object, so the results differ.',
    tryThis: 'Add a Rectangle with an area() method. The loop should not need a new special case.',
    check: 'What shared method does the loop call?', answer: 'area', hint: 'Look after shape. in the final line.'
  },
  {
    id: 16, title: 'Choose the right kind of method', topic: 'OOP · method design',
    idea: 'An instance method uses one object. A class method can create an object from alternate input. A static method is a related helper that needs neither.',
    code: `class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, value):
        return cls((value - 32) * 5 / 9)

    @staticmethod
    def is_freezing(value):
        return value <= 0

temp = Temperature.from_fahrenheit(32)
print(temp.celsius)
print(Temperature.is_freezing(temp.celsius))`,
    output: '0.0\nTrue',
    why: 'The class method builds a Temperature from Fahrenheit. The static method checks a number without needing a particular object.',
    tryThis: 'Try 212°F. Explain why from_fahrenheit is a class method.',
    check: 'Which decorator marks an alternate constructor?', answer: 'classmethod', hint: 'It receives cls rather than self.'
  },
  {
    id: 17, title: 'Ask a question of data', topic: 'Data · workflow and CSV',
    idea: 'Data science begins with a question, a small dataset, and a check of what each column means. A CSV file is a table stored as text.',
    code: `import csv
from io import StringIO

text = "name,score\\nAsha,80\\nRavi,90\\n"
rows = list(csv.DictReader(StringIO(text)))
print(len(rows))
print(rows[0]["name"])`,
    output: '2\nAsha',
    why: 'DictReader uses the first row as column names. We have two observations and each field is initially text.',
    tryThis: 'Add a third row. Write one question you could answer with name and score.',
    check: 'How many data rows are in this example?', answer: '2', hint: 'Do not count the header row.'
  },
  {
    id: 18, title: 'Use arrays for numerical work', topic: 'Data · NumPy', runMode: 'guided',
    idea: 'NumPy arrays hold many numbers with a shape. Array operations apply to all values at once, which is useful for features and model calculations.',
    setup: 'Create a virtual environment, then run: python -m pip install numpy', file: 'numpy_example.py', command: 'python numpy_example.py',
    code: `import numpy as np

scores = np.array([2, 4, 6])
print((scores * 2).tolist())
print(scores.mean())`,
    output: '[4, 8, 12]\n4.0',
    why: 'Multiplication applies to every element. mean() adds the values and divides by three.',
    tryThis: 'Make a 2×2 array. Inspect its shape and mean.',
    check: 'What is the mean of [2, 4, 6]?', answer: '4', hint: 'Add the values and divide by three.',
    source: 'https://numpy.org/doc/stable/user/absolute_beginners'
  },
  {
    id: 19, title: 'Read a table with pandas', topic: 'Data · DataFrames', runMode: 'guided',
    idea: 'A DataFrame is a table with named columns. Inspect its shape, column types, and a few rows before calculating anything.',
    setup: 'In a virtual environment: python -m pip install pandas', file: 'table_example.py', command: 'python table_example.py',
    code: `import pandas as pd

frame = pd.DataFrame({"name": ["Asha", "Ravi"], "score": [70, 90]})
print(frame.shape)
print(frame["score"].mean())`,
    output: '(2, 2)\n80.0',
    why: 'The table has two rows and two columns. The mean score is (70 + 90) / 2.',
    tryThis: 'Add a third student, then inspect frame.head() and frame.dtypes.',
    check: 'How many columns are in this DataFrame?', answer: '2', hint: 'Count name and score.',
    source: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html'
  },
  {
    id: 20, title: 'Clean missing values', topic: 'Data · quality', runMode: 'guided',
    idea: 'Before modeling, check for missing, duplicate, and impossible values. Decide how to handle each case using the meaning of the data.',
    setup: 'In a virtual environment: python -m pip install pandas', file: 'clean_example.py', command: 'python clean_example.py',
    code: `import pandas as pd

frame = pd.DataFrame({"score": [70.0, None, 90.0]})
print(frame["score"].isna().sum())
filled = frame["score"].fillna(frame["score"].median())
print(filled.tolist())`,
    output: '1\n[70.0, 80.0, 90.0]',
    why: 'One score is missing. The median of the observed scores is 80, so this example uses 80 to fill the gap. In real work, explain and check that choice.',
    tryThis: 'Try dropping the missing row instead. Compare how many rows remain.',
    check: 'How many scores were missing?', answer: '1', hint: 'isna().sum() counts them.',
    source: 'https://pandas.pydata.org/docs/user_guide/missing_data.html'
  },
  {
    id: 21, title: 'Describe a distribution', topic: 'Data · statistics',
    idea: 'Mean and median describe the center. Spread describes variation. Probability describes how often an event occurs; an outlier can move the mean more than the median.',
    code: `from statistics import mean, median, pstdev

scores = [2, 4, 4, 6]
print(mean(scores))
print(median(scores))
print(round(pstdev(scores), 2))
print(sum(score >= 4 for score in scores) / len(scores))`,
    output: '4\n4.0\n1.41\n0.75',
    why: 'Both measures of center are four. The population standard deviation describes spread. Three of four scores are at least four, so that empirical probability is 3/4.',
    tryThis: 'Replace 6 with 60. Compare the mean, median, spread, and probability of a score at least four.',
    check: 'Which measure is usually less moved by one extreme outlier: mean or median?', answer: 'median', hint: 'One of them depends on the middle ordered value.',
    source: 'https://docs.python.org/3/library/statistics.html'
  },
  {
    id: 22, title: 'Choose a useful plot', topic: 'Data · visualization', runMode: 'guided',
    idea: 'A plot should answer a question. Bars compare categories, a line shows change over time, and a histogram shows the shape of numerical values.',
    setup: 'In a virtual environment: python -m pip install matplotlib', file: 'plot_example.py', command: 'python plot_example.py',
    code: `import matplotlib.pyplot as plt

names = ["Asha", "Ravi", "Mina"]
scores = [70, 90, 80]
plt.bar(names, scores)
plt.ylabel("Score")
plt.title("Scores by student")
plt.savefig("scores.png")
print("Saved scores.png")`,
    output: 'Saved scores.png (open the image file to see the bar chart)',
    why: 'The x-axis holds categories and the y-axis holds numeric scores. Labels make the chart understandable without guessing.',
    tryThis: 'Try a histogram for many exam scores. Ask what the distribution shows.',
    check: 'Which chart compares named categories: bar or line?', answer: 'bar', hint: 'Each name gets its own bar.',
    source: 'https://matplotlib.org/stable/tutorials/pyplot.html'
  },
  {
    id: 23, title: 'Meet vectors and slopes', topic: 'ML maths · linear algebra and calculus',
    idea: 'An ML example often turns one row into a feature vector. A dot product combines features with weights. A derivative describes how a prediction error changes when a weight changes.',
    code: `features = [2, 3]
weights = [4, 5]
prediction = sum(x * w for x, w in zip(features, weights))
print(prediction)

# For error(w) = (w - 3) ** 2, the slope is 2 * (w - 3).
w = 5
print(2 * (w - 3))`,
    output: '23\n4',
    why: 'The dot product is 2×4 + 3×5 = 23. At w=5, the error slope is positive, so reducing w would move toward the minimum at 3.',
    tryThis: 'Change one weight and predict how the dot product changes. Sketch the error curve around w=3.',
    check: 'What is the dot product of [2, 3] and [4, 5]?', answer: '23', hint: 'Multiply matching positions, then add.'
  },
  {
    id: 24, title: 'Split data before fitting', topic: 'ML · evaluation and leakage', runMode: 'guided',
    idea: 'Training data teaches the model. Test data estimates performance on unseen examples. Split first; fit preprocessing only on training data to avoid leakage.',
    setup: 'In a virtual environment: python -m pip install scikit-learn', file: 'split_example.py', command: 'python split_example.py',
    code: `from sklearn.model_selection import train_test_split

X = [[1], [2], [3], [4], [5]]
y = [2, 4, 6, 8, 10]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
print(len(X_train), len(X_test))`,
    output: '4 1',
    why: 'Four rows are for learning and one is held back. If the test row influences cleaning or feature selection, the evaluation may look falsely good.',
    tryThis: 'Explain why you must not calculate a normalizing mean from the full dataset before the split.',
    check: 'Which set is held back for final evaluation: train or test?', answer: 'test', hint: 'It should represent unseen data.',
    source: 'https://scikit-learn.org/stable/common_pitfalls.html'
  },
  {
    id: 25, title: 'Fit a first model and compare', topic: 'ML · baseline and error', runMode: 'guided',
    idea: 'A model predicts from features. Compare it with a simple baseline and measure error on held-out data. A low training error alone proves little.',
    setup: 'In a virtual environment: python -m pip install scikit-learn', file: 'model_example.py', command: 'python model_example.py',
    code: `from sklearn.linear_model import LinearRegression

X_train = [[1], [2], [3]]
y_train = [2, 4, 6]
model = LinearRegression().fit(X_train, y_train)
prediction = model.predict([[4]])[0]
truth = 8
baseline = sum(y_train) / len(y_train)
print(round(prediction, 1))
print(round(abs(prediction - truth), 1))
print(round(abs(baseline - truth), 1))`,
    output: '8.0\n0.0\n4.0',
    why: 'The example relationship is y=2x. On this held-out point, the model has zero absolute error and the training-mean baseline has error four. Real evaluation needs enough unseen examples to estimate error reliably.',
    tryThis: 'Predict for 5. Then explain why reporting only training error could be misleading.',
    check: 'For y=2x, what should x=4 predict?', answer: '8', hint: 'Multiply four by two.',
    source: 'https://scikit-learn.org/stable/getting_started.html'
  },
  {
    id: 26, title: 'Understand a web request', topic: 'Web · HTTP and JSON',
    idea: 'A browser sends a request to a URL. The server chooses a route and sends a response. An API often returns JSON, a text format for structured values.',
    code: `import json

response = {"message": "Hello", "count": 2}
print(json.dumps(response))`,
    output: '{"message": "Hello", "count": 2}',
    why: 'json.dumps converts the Python dictionary to JSON text. Flask, FastAPI, and Django all help handle requests and responses.',
    tryThis: 'Add a list of topics to the response. Explain the difference between a URL path and a JSON body.',
    check: 'What format is often used for API responses?', answer: 'json', hint: 'It resembles a Python dictionary.'
  },
  {
    id: 27, title: 'Build one Flask route', topic: 'Web · Flask', runMode: 'guided',
    idea: 'Flask is a small web framework. A route decorator connects a URL to a Python function. Start with one response before adding pages or data.',
    setup: 'In a virtual environment: python -m pip install flask', file: 'app.py', command: 'python -m flask --app app run',
    code: `from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return "Hello from Flask"`,
    output: 'Open http://127.0.0.1:5000/ to see: Hello from Flask',
    why: 'Flask creates the server app. The route chooses /, and home returns the response body.',
    tryThis: 'Add a /about route that returns one sentence about your learning project.',
    check: 'Which decorator connects home() to the root URL?', answer: 'route', hint: 'Look above def home().',
    source: 'https://flask.palletsprojects.com/en/stable/quickstart/'
  },
  {
    id: 28, title: 'Make a Flask page dynamic', topic: 'Web · Flask routes and templates', runMode: 'guided',
    idea: 'A route can accept a value from the URL. A template turns data into HTML so the page changes for each request.',
    setup: 'Continue in the same Flask virtual environment.', file: 'app.py', command: 'python -m flask --app app run',
    code: `from flask import Flask, render_template_string

app = Flask(__name__)

@app.route("/hello/<name>")
def hello(name):
    return render_template_string("<h1>Hello, {{ name }}</h1>", name=name)`,
    output: 'Open /hello/Asha to see: Hello, Asha',
    why: 'Flask takes name from the URL. The template inserts that value into HTML; a full project would keep templates in separate files.',
    tryThis: 'Add a second route that displays a favorite programming topic.',
    check: 'In /hello/Asha, what value reaches the name parameter?', answer: 'Asha', hint: 'It is the final URL segment.',
    source: 'https://flask.palletsprojects.com/en/stable/quickstart/'
  },
  {
    id: 29, title: 'Build a first FastAPI endpoint', topic: 'Web · FastAPI', runMode: 'guided',
    idea: 'FastAPI is designed for APIs. A path operation connects an HTTP method and path to a function; returned dictionaries become JSON.',
    setup: 'In a virtual environment: python -m pip install "fastapi[standard]"', file: 'main.py', command: 'fastapi dev main.py',
    code: `from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Hello from FastAPI"}`,
    output: 'Open http://127.0.0.1:8000/ for JSON; open /docs for interactive API docs.',
    why: 'GET means reading a resource. FastAPI converts the returned dictionary into a JSON response.',
    tryThis: 'Change the message. Use /docs to send a GET request and inspect the response.',
    check: 'Which HTTP method is used by @app.get("/")?', answer: 'get', hint: 'The method is in the decorator name.',
    source: 'https://fastapi.tiangolo.com/tutorial/first-steps/'
  },
  {
    id: 30, title: 'Use typed FastAPI parameters', topic: 'Web · FastAPI validation', runMode: 'guided',
    idea: 'A typed path parameter tells FastAPI how to parse input. Invalid input receives a clear error response instead of reaching your function as the wrong type.',
    setup: 'Continue in the same FastAPI virtual environment.', file: 'main.py', command: 'fastapi dev main.py',
    code: `from fastapi import FastAPI

app = FastAPI()

@app.get("/double/{value}")
def double(value: int):
    return {"result": value * 2}`,
    output: 'Open /double/4 for {"result":8}; try /double/cat to see a validation error.',
    why: 'The int annotation makes the input rule visible and lets FastAPI validate the path value.',
    tryThis: 'Add an optional query parameter to choose a multiplier.',
    check: 'What does /double/4 return as result?', answer: '8', hint: 'The function multiplies value by two.',
    source: 'https://fastapi.tiangolo.com/tutorial/path-params/'
  },
  {
    id: 31, title: 'Start a Django project and view', topic: 'Web · Django', runMode: 'guided',
    idea: 'Django gives a larger project structure. A project contains settings and URL configuration; an app groups one feature, such as a lessons page.',
    setup: 'In a virtual environment: python -m pip install django', file: 'project walkthrough', command: 'python manage.py runserver',
    code: `# Terminal: create a project and an app
django-admin startproject mysite
cd mysite
python manage.py startapp pages

# pages/views.py
from django.http import HttpResponse
def home(request):
    return HttpResponse("Hello from Django")

# mysite/urls.py: add this route to urlpatterns
from django.urls import path
from pages.views import home
urlpatterns = [path("", home)]`,
    output: 'Run the development server, then open http://127.0.0.1:8000/ to see Hello from Django.',
    why: 'The project URL table maps / to the view. The view receives a request and returns an HTTP response.',
    tryThis: 'Add a /about path and a matching view. Keep each file in its named location.',
    check: 'Which function handles the root URL in this example?', answer: 'home', hint: 'Look inside path("", ...).',
    source: 'https://docs.djangoproject.com/en/stable/intro/tutorial01/'
  },
  {
    id: 32, title: 'See Django models and templates', topic: 'Web · Django data and pages', runMode: 'guided',
    idea: 'A model describes stored data. A template describes HTML. A view loads data and passes it to the template. Learn these pieces before adding accounts or deployment.',
    setup: 'Continue from the Django project in lesson 31. Add pages to INSTALLED_APPS, then create and apply migrations.', file: 'project walkthrough', command: 'python manage.py makemigrations && python manage.py migrate',
    code: `# pages/models.py
from django.db import models
class Note(models.Model):
    title = models.CharField(max_length=100)

# pages/views.py
from django.shortcuts import render
from .models import Note
def notes(request):
    return render(request, "notes.html", {"notes": Note.objects.all()})

# pages/templates/notes.html
<h1>Notes</h1>
{% for note in notes %}<p>{{ note.title }}</p>{% endfor %}

# mysite/urls.py: add a URL for the notes view
from django.urls import path
from pages.views import notes
urlpatterns += [path("notes/", notes)]`,
    output: 'After routing /notes/ to the view, the template displays stored Note titles.',
    why: 'The model defines a database table, the view queries it, and the template formats the response. Migrations update the database schema.',
    tryThis: 'Create one Note in the Django shell with Note.objects.create(title="First note"), then open /notes/. Explain what each file does.',
    check: 'Which Django component defines stored fields: model, view, or template?', answer: 'model', hint: 'It subclasses models.Model.',
    source: 'https://docs.djangoproject.com/en/stable/intro/tutorial02/'
  }
];
