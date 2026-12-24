'use strict';

const pandasModule = {
  id: 'pandas',
  title: 'Pandas & NumPy',
  description: 'Pandas is the go-to Python library for data analysis and manipulation. Combined with NumPy for numerical computing, these two libraries form the foundation of Python data science. You will load, clean, transform, and analyse real datasets.',
  objectives: [
    'Understand what DataFrames and Series are and when to use each',
    'Create DataFrames from Python dictionaries and load data from CSV files',
    'Select rows and columns using label-based and position-based indexing',
    'Filter DataFrames using boolean conditions and the query method',
    'Handle missing values and duplicate rows to clean messy datasets',
    'Aggregate data with groupby, mean, count, and pivot tables',
    'Merge and concatenate DataFrames to combine multiple data sources',
    'Use NumPy arrays for fast numerical computations',
  ],
  goals: [
    'Load a CSV file into a DataFrame and inspect its shape and column types',
    'Select all rows where a numeric column exceeds a threshold value',
    'Drop all rows with missing values and report how many were removed',
    'Group a DataFrame by a category column and calculate the mean of a numeric column',
    'Merge two DataFrames on a shared key column using an inner join',
    'Sort a DataFrame by a column in descending order',
    'Create a new column calculated from existing columns',
    'Write a cleaned DataFrame back out to a new CSV file',
  ],
  lessons: [
    {
      id: 'pandas-1',
      title: 'Lesson 1: What Are Pandas and NumPy?',
      content: `Pandas and NumPy are the two most important Python libraries for working with data. They are used by data analysts, data scientists, and machine learning engineers every day.

NUMPY — NUMERICAL PYTHON
NumPy provides the ndarray: a fast, memory-efficient array for numerical data.

  import numpy as np

  a = np.array([1, 2, 3, 4, 5])
  a * 2          # [2, 4, 6, 8, 10] — no loop needed
  a.mean()       # 3.0
  a.sum()        # 15
  a.max()        # 5

NumPy operations apply to every element at once (vectorized). This is 10–100x faster than a Python for loop on large datasets.

NumPy arrays are:
  - Fixed in type (all elements must be the same dtype, e.g. float64)
  - Fixed in size (you cannot add or remove elements)
  - Multi-dimensional (1D arrays, 2D matrices, 3D tensors)

PANDAS — PANEL DATA
Pandas is built on top of NumPy. It adds two key data structures:

  Series  — a one-dimensional labelled array (like a single column in a spreadsheet)
  DataFrame — a two-dimensional labelled table (like a spreadsheet or SQL table)

  import pandas as pd

  # Series
  s = pd.Series([10, 20, 30], index=['a', 'b', 'c'])
  s['b']    # 20

  # DataFrame
  df = pd.DataFrame({
      'name':  ['Alice', 'Bob', 'Carol'],
      'score': [85, 92, 78],
      'grade': ['B', 'A', 'C'],
  })

IMPORT CONVENTIONS
  import pandas as pd
  import numpy as np

Always use these exact aliases — they are universal across tutorials, books, and job interviews.

WHEN TO USE EACH
  NumPy   — raw numerical computations, matrix operations, ML algorithms
  Pandas  — loading, cleaning, exploring, and transforming tabular data

INSTALLING
  pip install pandas numpy

Check versions:
  pd.__version__
  np.__version__`,
      quiz: [
        {
          question: 'What is the main difference between a NumPy array and a Python list?',
          options: [
            'NumPy arrays can only store numbers; Python lists can store any type',
            'NumPy arrays apply operations to all elements at once (vectorized) and are much faster for large data',
            'Python lists support indexing; NumPy arrays do not',
            'NumPy arrays are stored on disk; Python lists are stored in memory',
          ],
          answer: 1,
        },
        {
          question: 'What is a Pandas DataFrame?',
          options: [
            'A one-dimensional array with an index',
            'A two-dimensional labelled table with rows and columns, like a spreadsheet',
            'A special type of Python dictionary that supports SQL queries',
            'A NumPy array with named dimensions',
          ],
          answer: 1,
        },
        {
          question: 'Which import convention is correct for Pandas?',
          options: [
            'import pandas',
            'from pandas import *',
            'import pandas as pd',
            'import pd from pandas',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write the two import statements for pandas and numpy using the standard aliases (pd and np), then create a NumPy array called "scores" containing the numbers 85, 92, 78, 95, 88.',
        starterCode: '# Import pandas as pd\n\n# Import numpy as np\n\n# Create a NumPy array called scores\n',
        solution: 'import pandas as pd\nimport numpy as np\n\nscores = np.array([85, 92, 78, 95, 88])',
      },
    },
    {
      id: 'pandas-2',
      title: 'Lesson 2: Creating and Reading DataFrames',
      content: `The first step in any data analysis task is getting data into a DataFrame. You can create one manually or read it from a file.

CREATING A DATAFRAME FROM A DICTIONARY
Each key becomes a column name. Each list becomes the column's values.

  import pandas as pd

  df = pd.DataFrame({
      'name':   ['Alice', 'Bob', 'Carol', 'David'],
      'age':    [28, 34, 22, 45],
      'city':   ['London', 'Paris', 'London', 'Berlin'],
      'salary': [52000, 68000, 41000, 89000],
  })

READING FROM FILES
  df = pd.read_csv('employees.csv')           — read a comma-separated file
  df = pd.read_csv('data.csv', sep='\t')      — tab-separated file
  df = pd.read_json('records.json')           — read a JSON file
  df = pd.read_excel('report.xlsx')           — read an Excel file

SAVING TO A FILE
  df.to_csv('clean_data.csv', index=False)    — write to CSV (index=False omits the row numbers)
  df.to_json('output.json', orient='records') — write to JSON

EXPLORING A DATAFRAME
  df.head()         — first 5 rows (or df.head(10) for first 10)
  df.tail()         — last 5 rows
  df.shape          — (number_of_rows, number_of_columns)
  df.columns        — list of column names
  df.index          — the row index (usually 0, 1, 2...)
  df.dtypes         — data type of each column
  df.info()         — summary: column names, dtypes, non-null counts, memory
  df.describe()     — statistics for numeric columns (count, mean, std, min, max, quartiles)

EXAMPLE df.info() OUTPUT
  <class 'pandas.core.frame.DataFrame'>
  RangeIndex: 4 entries, 0 to 3
  Data columns (total 4 columns):
   #   Column   Non-Null Count  Dtype
  ---  ------   --------------  -----
   0   name     4 non-null      object
   1   age      4 non-null      int64
   2   city     4 non-null      object
   3   salary   4 non-null      int64

UNDERSTANDING DTYPES
  object   — text (Python str)
  int64    — whole number
  float64  — decimal number
  bool     — True/False
  datetime64 — date and time values`,
      quiz: [
        {
          question: 'What does df.shape return?',
          options: [
            'A list of column names',
            'A tuple of (number_of_rows, number_of_columns)',
            'The memory size of the DataFrame',
            'The data types of all columns',
          ],
          answer: 1,
        },
        {
          question: 'You have a CSV file called "sales.csv". Which code loads it into a DataFrame called df?',
          options: [
            'df = pd.load("sales.csv")',
            'df = pd.read_csv("sales.csv")',
            'df = DataFrame.from_csv("sales.csv")',
            'df = pd.open("sales.csv")',
          ],
          answer: 1,
        },
        {
          question: 'What does df.describe() show?',
          options: [
            'The column names and their data types',
            'The first five rows of the DataFrame',
            'Summary statistics (count, mean, std, min, max, quartiles) for numeric columns',
            'The number of missing values in each column',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Create a DataFrame called df from a Python dictionary with three columns: "product" (list of strings: "Apple", "Banana", "Cherry"), "price" (list of numbers: 1.20, 0.50, 2.80), and "in_stock" (list of booleans: True, True, False). Then write the code to display the first 5 rows.',
        starterCode: 'import pandas as pd\n\n# Create the DataFrame\ndf = pd.DataFrame({\n    # Add your columns here\n})\n\n# Display first 5 rows\n',
        solution: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "product": ["Apple", "Banana", "Cherry"],\n    "price": [1.20, 0.50, 2.80],\n    "in_stock": [True, True, False],\n})\n\ndf.head()',
      },
    },
    {
      id: 'pandas-3',
      title: 'Lesson 3: Selecting and Filtering Data',
      content: `After loading a DataFrame, the most common tasks are selecting specific columns and filtering rows that match a condition.

SELECTING COLUMNS
  df['name']            — returns a Series (single column)
  df[['name', 'age']]   — returns a DataFrame (multiple columns, note double brackets)

SELECTING ROWS BY POSITION
  df.iloc[0]            — first row (0-based integer index)
  df.iloc[-1]           — last row
  df.iloc[0:3]          — first three rows (like list slicing)
  df.iloc[0:3, 0:2]     — first three rows, first two columns

SELECTING ROWS BY LABEL
  df.loc[0]             — row with index label 0
  df.loc[0:2]           — rows with index labels 0 to 2 (inclusive)
  df.loc[0, 'name']     — single value at row 0, column 'name'

BOOLEAN FILTERING
Create a boolean condition and pass it inside df[...]:

  # Rows where age is greater than 30
  df[df['age'] > 30]

  # Rows where city is London
  df[df['city'] == 'London']

  # Multiple conditions — use & (and) or | (or), with parentheses
  df[(df['age'] > 30) & (df['city'] == 'London')]
  df[(df['salary'] > 50000) | (df['age'] < 25)]

COMMON MISTAKE — do not use Python's "and" and "or" with DataFrames:
  df[df['age'] > 30 and df['city'] == 'London']  # ERROR
  df[(df['age'] > 30) & (df['city'] == 'London')] # CORRECT

THE .query() METHOD
An alternative syntax that is easier to read:
  df.query('age > 30')
  df.query('city == "London"')
  df.query('age > 30 and city == "London"')

.isin() — MATCH AGAINST A LIST
  df[df['city'].isin(['London', 'Paris'])]   — rows where city is London or Paris
  df[~df['city'].isin(['Berlin'])]           — rows where city is NOT Berlin (~  means NOT)

COUNTING RESULTS
  len(df[df['age'] > 30])          — number of matching rows
  df[df['age'] > 30].shape[0]      — same thing`,
      quiz: [
        {
          question: 'What is the difference between df["name"] and df[["name"]]?',
          options: [
            'There is no difference — both return the same result',
            'df["name"] returns a Series; df[["name"]] returns a one-column DataFrame',
            'df["name"] returns the first value; df[["name"]] returns all values',
            'df["name"] selects by label; df[["name"]] selects by position',
          ],
          answer: 1,
        },
        {
          question: 'You want rows where score > 80 AND grade == "A". Which code is correct?',
          options: [
            'df[df["score"] > 80 and df["grade"] == "A"]',
            'df[df["score"] > 80 & df["grade"] == "A"]',
            'df[(df["score"] > 80) & (df["grade"] == "A")]',
            'df[df["score"] > 80, df["grade"] == "A"]',
          ],
          answer: 2,
        },
        {
          question: 'What does df.iloc[2] return?',
          options: [
            'The row with index label 2',
            'The third row (0-based position 2)',
            'The column at position 2',
            'The value in the second row of the third column',
          ],
          answer: 1,
        },
        {
          question: 'Which method lets you filter a DataFrame using a SQL-like string expression?',
          options: ['df.filter()', 'df.select()', 'df.where()', 'df.query()'],
          answer: 3,
        },
      ],
      exercise: {
        prompt: 'Write a single line of pandas code that filters the DataFrame df to only return rows where the "score" column is greater than 80. Store the result in a variable called high_scorers.',
        starterCode: 'import pandas as pd\n\n# df already exists with a "score" column\n\n# Filter to rows where score > 80\nhigh_scorers = ',
        solution: 'import pandas as pd\n\nhigh_scorers = df[df["score"] > 80]',
      },
    },
    {
      id: 'pandas-4',
      title: 'Lesson 4: Cleaning Data',
      content: `Real-world data is messy. Missing values, duplicates, wrong types, and inconsistent formatting are the norm. Pandas provides a full toolkit for cleaning data before analysis.

FINDING MISSING VALUES
  df.isnull()           — DataFrame of True/False for each cell
  df.isnull().sum()     — count of missing values per column
  df.isnull().sum().sum() — total missing values in the whole DataFrame
  df.notnull()          — inverse of isnull()

HANDLING MISSING VALUES
  df.dropna()                      — drop ALL rows with any missing value
  df.dropna(subset=['age'])        — drop rows missing only the 'age' column
  df.dropna(thresh=3)              — keep rows with at least 3 non-null values
  df.fillna(0)                     — replace all NaN with 0
  df.fillna({'age': 0, 'city': 'Unknown'})  — fill different columns differently
  df['salary'].fillna(df['salary'].mean())  — fill with the column mean

HANDLING DUPLICATES
  df.duplicated()                  — True for rows that are exact duplicates
  df.duplicated().sum()            — count of duplicate rows
  df.drop_duplicates()             — remove duplicate rows, keep first occurrence
  df.drop_duplicates(subset=['email']) — remove rows with duplicate email

RENAMING COLUMNS
  df.rename(columns={'old_name': 'new_name', 'another': 'better'})

CHANGING DATA TYPES
  df['age'] = df['age'].astype(int)
  df['price'] = df['price'].astype(float)
  df['date'] = pd.to_datetime(df['date'])

REPLACING VALUES
  df['grade'].replace({'A+': 'A', 'B+': 'B'})

STRING CLEANING
  df['name'].str.lower()          — convert to lowercase
  df['name'].str.upper()          — convert to uppercase
  df['name'].str.strip()          — remove leading/trailing whitespace
  df['email'].str.contains('@')   — boolean: does value contain '@'?

DROPPING COLUMNS
  df.drop(columns=['unwanted_column'])
  df.drop(columns=['col1', 'col2'])

IMPORTANT — INPLACE VS RETURNING NEW DATAFRAME
Most Pandas methods return a NEW DataFrame. The original is unchanged unless you reassign:
  df = df.dropna()         — correct: reassign
  df.dropna(inplace=True)  — alternative: modify in place (avoid when chaining)`,
      quiz: [
        {
          question: 'What does df.isnull().sum() return?',
          options: [
            'The total number of missing values across the entire DataFrame',
            'A count of missing values per column',
            'A True/False value for the whole DataFrame',
            'The number of rows that have at least one missing value',
          ],
          answer: 1,
        },
        {
          question: 'You call df.dropna() without reassigning. What happens to df?',
          options: [
            'df is permanently modified — the rows are gone',
            'df is unchanged — dropna() returns a new DataFrame without modifying the original',
            'dropna() raises an error unless you pass inplace=True',
            'The missing values are replaced with NaN again on the next operation',
          ],
          answer: 1,
        },
        {
          question: 'Which method removes duplicate rows from a DataFrame?',
          options: ['df.remove_duplicates()', 'df.unique()', 'df.drop_duplicates()', 'df.deduplicate()'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write three lines of pandas code: (1) count the missing values in each column of df and store in missing_counts, (2) create a new DataFrame clean_df with all rows containing missing values dropped, (3) count the duplicate rows in clean_df and store in dup_count.',
        starterCode: 'import pandas as pd\n\n# Count missing values per column\nmissing_counts = \n\n# Drop rows with missing values\nclean_df = \n\n# Count duplicate rows\ndup_count = ',
        solution: 'import pandas as pd\n\nmissing_counts = df.isnull().sum()\n\nclean_df = df.dropna()\n\ndup_count = clean_df.duplicated().sum()',
      },
    },
    {
      id: 'pandas-5',
      title: 'Lesson 5: Aggregation and GroupBy',
      content: `Aggregation means summarising many values down to one (sum, mean, count). GroupBy splits the DataFrame by a category, applies an aggregation, and combines the results.

BASIC AGGREGATION
  df['salary'].sum()     — total of all salaries
  df['salary'].mean()    — average salary
  df['salary'].median()  — median salary
  df['salary'].min()     — lowest salary
  df['salary'].max()     — highest salary
  df['salary'].std()     — standard deviation
  df['salary'].count()   — number of non-null values

VALUE COUNTS
  df['city'].value_counts()   — count how many times each city appears, sorted by frequency

GROUPBY — THE MOST POWERFUL TOOL
  grouped = df.groupby('city')

  grouped['salary'].mean()   — average salary per city
  grouped['salary'].sum()    — total salary per city
  grouped.size()             — number of rows per city (includes NaN)
  grouped.count()            — number of non-null values per column per city

GROUPBY WITH MULTIPLE COLUMNS
  df.groupby(['city', 'department'])['salary'].mean()

USING .agg() FOR MULTIPLE AGGREGATIONS AT ONCE
  df.groupby('city').agg({
      'salary': ['mean', 'max', 'count'],
      'age': 'mean',
  })

SORTING RESULTS
  df.sort_values('salary')                     — ascending (default)
  df.sort_values('salary', ascending=False)    — descending
  df.sort_values(['city', 'salary'])           — sort by multiple columns

CREATING NEW COLUMNS
  df['salary_k'] = df['salary'] / 1000               — salary in thousands
  df['full_name'] = df['first'] + ' ' + df['last']   — concatenate strings

PIVOT TABLES
A pivot table reshapes data, like groupby but displayed as a 2D table:
  df.pivot_table(
      values='salary',
      index='city',
      columns='department',
      aggfunc='mean',
  )

APPLYING A FUNCTION TO EVERY ROW
  def categorise(row):
      if row['salary'] > 60000:
          return 'High'
      return 'Low'

  df['band'] = df.apply(categorise, axis=1)   # axis=1 means row-by-row`,
      quiz: [
        {
          question: 'What does df.groupby("city")["salary"].mean() return?',
          options: [
            'The mean salary across all cities combined',
            'The mean salary for each unique city value as a Series indexed by city',
            'A new DataFrame with the city column replaced by mean salary',
            'An error because you cannot apply mean() after groupby()',
          ],
          answer: 1,
        },
        {
          question: 'You want both the mean and maximum salary grouped by department. Which syntax is correct?',
          options: [
            'df.groupby("department")["salary"].mean().max()',
            'df.groupby("department").agg({"salary": ["mean", "max"]})',
            'df.groupby("department")["salary"].summarise(["mean", "max"])',
            'df.groupby("department").describe("salary")',
          ],
          answer: 1,
        },
        {
          question: 'Which method shows how many times each unique value appears in a column, sorted by frequency?',
          options: ['df["col"].count()', 'df["col"].unique()', 'df["col"].value_counts()', 'df["col"].frequency()'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write pandas code that groups df by the "category" column and calculates the mean of the "value" column for each category. Store the result in category_means.',
        starterCode: 'import pandas as pd\n\n# df has "category" and "value" columns\n\n# Group by category and calculate mean value\ncategory_means = ',
        solution: 'import pandas as pd\n\ncategory_means = df.groupby("category")["value"].mean()',
      },
    },
    {
      id: 'pandas-6',
      title: 'Lesson 6: Merging and Joining DataFrames',
      content: `Real datasets are often split across multiple tables. Merging combines them into one, just like SQL JOINs.

CONCATENATING DATAFRAMES
pd.concat() stacks DataFrames vertically or horizontally.

  # Vertical stack (more rows) — both DataFrames must have the same columns
  combined = pd.concat([df1, df2])
  combined = pd.concat([df1, df2], ignore_index=True)  # reset the index

  # Horizontal stack (more columns) — both DataFrames must have the same number of rows
  combined = pd.concat([df1, df2], axis=1)

MERGING DATAFRAMES
pd.merge() combines DataFrames based on matching values in one or more columns.

  orders = pd.DataFrame({
      'order_id': [1, 2, 3],
      'customer_id': [10, 20, 10],
      'amount': [50, 80, 120],
  })

  customers = pd.DataFrame({
      'customer_id': [10, 20, 30],
      'name': ['Alice', 'Bob', 'Carol'],
  })

  result = pd.merge(orders, customers, on='customer_id')

JOIN TYPES
  how='inner'  — only rows where the key exists in BOTH DataFrames (default)
  how='left'   — all rows from the left DataFrame; NaN where no match on the right
  how='right'  — all rows from the right DataFrame; NaN where no match on the left
  how='outer'  — all rows from BOTH DataFrames; NaN where there is no match

EXAMPLE RESULTS (using orders and customers above)
  Inner join: 2 rows (order 1 and 2 — customer 30 has no orders)
  Left join:  3 rows (all orders — order 3 gets Alice matched again)
  Outer join: 4 rows (includes customer 30 with NaN for order fields)

MERGING ON DIFFERENT COLUMN NAMES
If the key columns have different names in each DataFrame:
  pd.merge(orders, customers, left_on='cust_id', right_on='customer_id')

MERGING ON MULTIPLE COLUMNS
  pd.merge(df1, df2, on=['year', 'month'])

CHECKING MERGE RESULTS
Always check the shape after merging:
  print(f"Before: orders={len(orders)}, customers={len(customers)}")
  print(f"After merge: {result.shape}")

Unexpected row counts often mean duplicate keys — investigate with:
  orders['customer_id'].value_counts()

AVOIDING DUPLICATE COLUMN NAMES
When both DataFrames have a column with the same name (other than the key), Pandas adds _x and _y suffixes:
  result.rename(columns={'name_x': 'order_name', 'name_y': 'customer_name'})

Or use the suffixes parameter:
  pd.merge(df1, df2, on='id', suffixes=('_order', '_customer'))`,
      quiz: [
        {
          question: 'What is the difference between pd.concat() and pd.merge()?',
          options: [
            'concat() stacks DataFrames top-to-bottom or side-by-side; merge() combines them by matching values in a key column',
            'concat() is for DataFrames from CSV files; merge() is for DataFrames from databases',
            'merge() is faster than concat() for large datasets',
            'concat() requires both DataFrames to have identical columns; merge() does not',
          ],
          answer: 0,
        },
        {
          question: 'You do a left join between orders and customers on customer_id. Customer 999 appears in orders but not in customers. What appears in the result for customer 999?',
          options: [
            'The row for customer 999 is dropped entirely',
            'The order row is kept and the customer columns are filled with NaN',
            'An error is raised because the key does not exist in the right DataFrame',
            'The row is duplicated once for each customer in the customers table',
          ],
          answer: 1,
        },
        {
          question: 'You call pd.concat([df1, df2]) and get duplicate index values (0,1,2,0,1,2). How do you fix this?',
          options: [
            'pd.concat([df1, df2], reset=True)',
            'pd.concat([df1, df2], ignore_index=True)',
            'pd.concat([df1, df2], reindex=True)',
            'You must manually set df2.index before concatenating',
          ],
          answer: 1,
        },
        {
          question: 'Which join type returns ALL rows from both DataFrames, using NaN where there is no match?',
          options: ['inner', 'left', 'right', 'outer'],
          answer: 3,
        },
      ],
      exercise: {
        prompt: 'Write pandas code that merges two DataFrames: "employees" and "departments". Both have a column called "dept_id". Use an inner join and store the result in "merged". Then write one more line that shows the shape of the merged DataFrame.',
        starterCode: 'import pandas as pd\n\n# employees has: emp_id, name, dept_id\n# departments has: dept_id, dept_name\n\n# Merge on dept_id using inner join\nmerged = \n\n# Show the shape\n',
        solution: 'import pandas as pd\n\nmerged = pd.merge(employees, departments, on="dept_id", how="inner")\n\nprint(merged.shape)',
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = pandasModule;
if (typeof window !== 'undefined') window.pandasModule = pandasModule;
