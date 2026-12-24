'use strict';

const machineLearningModule = {
  id: 'machine-learning',
  title: 'Machine Learning with Python',
  description: 'Machine learning teaches computers to learn patterns from data without being explicitly programmed. This module covers the full ML workflow: understanding data, training models, evaluating performance, and making predictions — using scikit-learn, the most widely-used ML library for Python.',
  objectives: [
    'Understand the difference between supervised, unsupervised, and reinforcement learning',
    'Follow the standard ML workflow from raw data to deployed model',
    'Build and train linear regression models for predicting continuous values',
    'Build and evaluate classification models using scikit-learn',
    'Preprocess data by scaling features and encoding categorical variables',
    'Evaluate models using cross-validation, precision, recall, and F1 score',
    'Avoid common pitfalls like data leakage and overfitting',
    'Tune model hyperparameters using GridSearchCV',
  ],
  goals: [
    'Explain what supervised learning is and give two real-world examples',
    'Split a dataset into training and test sets using train_test_split',
    'Train a LinearRegression model and calculate its R-squared score',
    'Train a DecisionTreeClassifier and read a classification report',
    'Scale features with StandardScaler without leaking test data into the scaler',
    'Use cross_val_score to get a reliable accuracy estimate',
    'Set up a GridSearchCV to tune at least two hyperparameters',
    'Explain the difference between overfitting and underfitting',
  ],
  lessons: [
    {
      id: 'machine-learning-1',
      title: 'Lesson 1: What Is Machine Learning?',
      content: `Machine learning (ML) is a branch of artificial intelligence where computers learn to perform tasks by finding patterns in data, rather than following hand-written rules. Instead of telling the computer exactly what to do in every situation, you give it examples and let it figure out the patterns itself.

TYPES OF MACHINE LEARNING

Supervised Learning
  — The training data is labeled: every input has a correct output.
  — The model learns a mapping from inputs to outputs.
  — Examples: spam detection (email → spam/not spam), house price prediction (features → price), image classification (photo → label).

Unsupervised Learning
  — The training data has no labels; the model finds hidden structure on its own.
  — Examples: customer segmentation (group similar customers), anomaly detection (find unusual transactions), topic modeling (find themes in documents).

Reinforcement Learning
  — An agent takes actions in an environment and receives rewards or penalties.
  — Used in game-playing AI (chess, Go), robotics, and recommendation systems.

ML VS. AI VS. DEEP LEARNING
  Artificial Intelligence — the broad goal: machines that exhibit intelligent behavior.
  Machine Learning — a subset of AI: systems that learn from data.
  Deep Learning — a subset of ML: ML using multi-layer neural networks (requires much more data and compute).
  Most practical ML work uses shallow models (scikit-learn) rather than deep learning.

REAL-WORLD USE CASES
  Spam filter — classifies emails as spam or not spam.
  Recommendation engine — Netflix, Spotify: suggests content based on past behavior.
  Image classification — detects objects in photos (self-driving cars, medical imaging).
  Fraud detection — flags unusual credit card transactions.
  Predictive maintenance — predicts when machines will fail before they do.
  Language translation — Google Translate, DeepL.

INSTALLING THE TOOLKIT
  pip install scikit-learn numpy pandas matplotlib

  scikit-learn  — the core ML library (models, preprocessing, evaluation)
  numpy         — fast numerical arrays and math
  pandas        — data loading and manipulation (covered in the Pandas module)
  matplotlib    — plotting and visualization`,
      quiz: [
        {
          question: 'Which type of machine learning requires labeled training data?',
          options: ['Reinforcement learning', 'Unsupervised learning', 'Supervised learning', 'Generative learning'],
          answer: 2,
        },
        {
          question: 'What is the relationship between AI, machine learning, and deep learning?',
          options: [
            'They are three unrelated fields',
            'Deep learning is a subset of ML, which is a subset of AI',
            'AI is a subset of deep learning',
            'Machine learning and deep learning are the same thing',
          ],
          answer: 1,
        },
        {
          question: 'A spam filter that classifies emails as spam or not spam is an example of:',
          options: ['Unsupervised learning', 'Reinforcement learning', 'Clustering', 'Supervised learning'],
          answer: 3,
        },
        {
          question: 'Which Python library is the most widely used for practical, non-deep-learning ML?',
          options: ['TensorFlow', 'PyTorch', 'scikit-learn', 'Keras'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write the pip install command to install the four core ML libraries: scikit-learn, numpy, pandas, and matplotlib. Then write a Python import statement that imports LinearRegression from sklearn.linear_model.',
        starterCode: `# Install command (as a comment showing what you would run):
# pip install ...

# Import LinearRegression from the correct sklearn submodule:
from sklearn. import `,
        solution: `# Install command (as a comment showing what you would run):
# pip install scikit-learn numpy pandas matplotlib

# Import LinearRegression from the correct sklearn submodule:
from sklearn.linear_model import LinearRegression`,
      },
    },
    {
      id: 'machine-learning-2',
      title: 'Lesson 2: The ML Workflow',
      content: `Every machine learning project follows the same core workflow. Understanding each step prevents the most common mistakes — especially data leakage and overfitting.

THE STANDARD ML WORKFLOW

  1. Collect data       — gather raw data relevant to your problem
  2. Explore data       — understand distributions, ranges, missing values
  3. Clean / preprocess — handle missing values, encode categories, scale features
  4. Split data         — divide into training set and test set before any fitting
  5. Choose a model     — pick an algorithm appropriate for your problem
  6. Train the model    — fit() the model on the training set only
  7. Evaluate           — measure performance on the test set
  8. Improve            — tune hyperparameters, try different models, add features
  9. Deploy             — serve predictions in a real application

SPLITTING DATA WITH TRAIN_TEST_SPLIT

  from sklearn.model_selection import train_test_split

  X_train, X_test, y_train, y_test = train_test_split(
      X, y,
      test_size=0.2,       # 20% for testing, 80% for training
      random_state=42,     # fixes the random seed so results are reproducible
  )

  X — feature matrix (inputs)
  y — target vector (outputs / labels)
  random_state — any integer; 42 is conventional but not magic.

WHY SPLIT DATA?

You need unseen data to measure how the model will perform in the real world. If you evaluate on the same data you trained on, the score looks great but means nothing — the model just memorized the answers.

OVERFITTING VS. UNDERFITTING

Overfitting
  — The model performs very well on training data but poorly on new data.
  — It learned the noise and quirks of the training set, not the real pattern.
  — Signs: training accuracy much higher than test accuracy.
  — Fixes: more data, simpler model, regularization, cross-validation.

Underfitting
  — The model performs poorly on both training and test data.
  — It is too simple to capture the underlying pattern.
  — Signs: low accuracy on both sets.
  — Fixes: more complex model, more features, more training.

The sweet spot — a model that generalizes: performs well on both training and test data.

DATA LEAKAGE
  — Accidentally using test data information during training.
  — The most common cause: fitting a scaler or encoder on the full dataset, then splitting.
  — Always split first, then fit preprocessors on the training set only.
  — Apply the fitted preprocessor to both train and test using transform().

TYPICAL DATA SHAPES

  X.shape  →  (n_samples, n_features)   e.g. (1000, 8)
  y.shape  →  (n_samples,)              e.g. (1000,)`,
      quiz: [
        {
          question: 'What is data leakage?',
          options: [
            'When training data is deleted by accident',
            'When information from the test set influences the training process',
            'When the model uses more memory than available',
            'When data is not scaled before training',
          ],
          answer: 1,
        },
        {
          question: 'What does random_state=42 do in train_test_split?',
          options: [
            'Uses exactly 42 samples for the test set',
            'Shuffles data 42 times before splitting',
            'Fixes the random seed so the split is reproducible',
            'Sets 42% of the data aside for testing',
          ],
          answer: 2,
        },
        {
          question: 'A model scores 99% on training data and 60% on test data. What problem does this describe?',
          options: ['Underfitting', 'Data leakage', 'Overfitting', 'Class imbalance'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a train_test_split call that splits X and y into training and test sets, using 20% for testing and random_state=42.',
        starterCode: `from sklearn.model_selection import train_test_split

# X and y are already defined as your feature matrix and target vector.
# Split them: 80% training, 20% testing, random_state=42.
X_train, X_test, y_train, y_test = train_test_split(
    # your arguments here
)`,
        solution: `from sklearn.model_selection import train_test_split

# X and y are already defined as your feature matrix and target vector.
# Split them: 80% training, 20% testing, random_state=42.
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42,
)`,
      },
    },
    {
      id: 'machine-learning-3',
      title: 'Lesson 3: Linear Regression',
      content: `Linear regression is the simplest and most interpretable supervised learning algorithm. It predicts a continuous numeric value — such as house price, temperature, or sales volume — by fitting a straight line through the data.

THE LINE OF BEST FIT

  y = m * x + b

  y — predicted output (target)
  x — input feature
  m — slope (how much y changes per unit of x)
  b — intercept (y-value when x is 0)

For multiple features (multiple linear regression):
  y = w1*x1 + w2*x2 + ... + wn*xn + b

  Each weight (wi) represents the feature's contribution to the prediction.
  Training finds the weights that minimize the total prediction error.

USING LINEARREGRESSION IN SCIKIT-LEARN

  from sklearn.linear_model import LinearRegression
  from sklearn.metrics import mean_squared_error, r2_score

  # 1. Create the model
  model = LinearRegression()

  # 2. Train on training data
  model.fit(X_train, y_train)

  # 3. Predict on test data
  y_pred = model.predict(X_test)

  # 4. Evaluate
  mse  = mean_squared_error(y_test, y_pred)
  r2   = r2_score(y_test, y_pred)

  print(f"MSE: {mse:.2f}")
  print(f"R2:  {r2:.2f}")

EVALUATION METRICS

Mean Squared Error (MSE)
  — Average of (predicted - actual)^2.
  — Lower is better. Units are squared (e.g. dollars^2 for house prices).
  — RMSE (root mean squared error) = sqrt(MSE), same units as the target.

R-squared (R2)
  — Proportion of variance in y explained by the model.
  — Range: 0 to 1. 1.0 is a perfect fit. 0 means the model is no better than predicting the mean.
  — Negative values are possible (model is worse than predicting the mean).

INSPECTING THE MODEL

  print(model.coef_)      # weights for each feature
  print(model.intercept_) # bias term

WHEN TO USE LINEAR REGRESSION
  — The relationship between features and target is roughly linear.
  — You need an interpretable model (the coefficients have meaning).
  — Baseline model: always try linear regression first before complex models.

WHEN IT FAILS
  — Non-linear relationships (use polynomial features or tree-based models).
  — Categorical targets (use classification models instead).
  — High outliers (outliers pull the line of best fit toward them).`,
      quiz: [
        {
          question: 'What does model.fit(X_train, y_train) do?',
          options: [
            'Makes predictions on the training data',
            'Finds the weights that minimize prediction error on the training set',
            'Splits the data into training and test sets',
            'Evaluates the model on a validation set',
          ],
          answer: 1,
        },
        {
          question: 'An R2 score of 0.85 means:',
          options: [
            '85 errors were made on the test set',
            'The model is correct 85% of the time',
            'The model explains 85% of the variance in the target variable',
            'The mean squared error is 0.85',
          ],
          answer: 2,
        },
        {
          question: 'What do model.coef_ values represent in a LinearRegression model?',
          options: [
            'The accuracy of the model for each class',
            'The weight (contribution) of each input feature toward the prediction',
            'The number of training samples per feature',
            'The intercept value for each feature',
          ],
          answer: 1,
        },
        {
          question: 'Which metric has the same units as the target variable?',
          options: ['R2 score', 'Mean Squared Error (MSE)', 'Root Mean Squared Error (RMSE)', 'Cross-entropy loss'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write the scikit-learn code to: (1) import LinearRegression and r2_score, (2) create a LinearRegression model, (3) train it on X_train and y_train, (4) predict on X_test, and (5) print the R2 score.',
        starterCode: `# Import LinearRegression and r2_score
from sklearn. import
from sklearn. import

# Create the model
model =

# Train on training data
model.

# Predict on test data
y_pred = model.

# Print the R2 score
print(r2_score(    ))`,
        solution: `# Import LinearRegression and r2_score
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score

# Create the model
model = LinearRegression()

# Train on training data
model.fit(X_train, y_train)

# Predict on test data
y_pred = model.predict(X_test)

# Print the R2 score
print(r2_score(y_test, y_pred))`,
      },
    },
    {
      id: 'machine-learning-4',
      title: 'Lesson 4: Classification',
      content: `Classification predicts which category an input belongs to, rather than a continuous number. The output is a discrete label: "spam" or "not spam", "cat" or "dog", "benign" or "malignant".

COMMON CLASSIFICATION ALGORITHMS

Logistic Regression
  — Despite the name, it is a classification algorithm.
  — Best for binary (two-class) problems.
  — Outputs a probability (0 to 1) that the input belongs to class 1.
  — from sklearn.linear_model import LogisticRegression

Decision Tree Classifier
  — Splits data into branches based on feature thresholds.
  — Interpretable: you can visualize the decision rules.
  — Prone to overfitting on small datasets.
  — from sklearn.tree import DecisionTreeClassifier

K-Nearest Neighbors (KNN)
  — Classifies a sample based on the majority class of its k nearest neighbors.
  — Simple and intuitive; no explicit training phase.
  — Slow on large datasets; sensitive to feature scale.
  — from sklearn.neighbors import KNeighborsClassifier

USING A CLASSIFIER

  from sklearn.tree import DecisionTreeClassifier
  from sklearn.metrics import accuracy_score, classification_report

  model = DecisionTreeClassifier(max_depth=5, random_state=42)
  model.fit(X_train, y_train)
  y_pred = model.predict(X_test)

  print(accuracy_score(y_test, y_pred))
  print(classification_report(y_test, y_pred))

EVALUATION METRICS FOR CLASSIFICATION

Accuracy
  — Percentage of correct predictions.
  — Misleading when classes are imbalanced (e.g., 95% negative means predicting all-negative gets 95% accuracy).

Precision
  — Of all predictions of "positive", what fraction were actually positive?
  — High precision → few false alarms.

Recall (Sensitivity)
  — Of all actual positives, what fraction did the model find?
  — High recall → few missed positives.

F1 Score
  — Harmonic mean of precision and recall.
  — Good single metric when you care about both.

Confusion Matrix
  — 2x2 table showing true positives, false positives, true negatives, false negatives.
  — from sklearn.metrics import confusion_matrix

GETTING PROBABILITIES

  proba = model.predict_proba(X_test)
  # Returns array of shape (n_samples, n_classes)
  # proba[:, 1] is the probability of the positive class

MULTI-CLASS CLASSIFICATION
  Most scikit-learn classifiers handle multiple classes automatically.
  classification_report shows metrics for each class separately.`,
      quiz: [
        {
          question: 'You are building a fraud detection model. Only 1% of transactions are fraud. Which metric is most important to maximize?',
          options: ['Accuracy', 'Precision only', 'Recall (to catch as many frauds as possible)', 'The confusion matrix diagonal'],
          answer: 2,
        },
        {
          question: 'What does model.predict_proba(X_test) return?',
          options: [
            'The class label for each sample',
            'The accuracy score for the test set',
            'The probability of each sample belonging to each class',
            'The confusion matrix values',
          ],
          answer: 2,
        },
        {
          question: 'Which of these is a classification algorithm, not a regression algorithm?',
          options: ['LinearRegression', 'Ridge', 'Lasso', 'LogisticRegression'],
          answer: 3,
        },
        {
          question: 'F1 score is the harmonic mean of:',
          options: ['Accuracy and recall', 'Precision and recall', 'Precision and accuracy', 'Recall and R2'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write code to train a DecisionTreeClassifier (max_depth=5, random_state=42) on X_train and y_train, predict on X_test, and print the classification_report.',
        starterCode: `from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import classification_report

# Create a DecisionTreeClassifier with max_depth=5 and random_state=42
model = DecisionTreeClassifier(            )

# Train on training data
model.fit(        )

# Predict on test data
y_pred =

# Print the classification report
print(classification_report(        ))`,
        solution: `from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import classification_report

# Create a DecisionTreeClassifier with max_depth=5 and random_state=42
model = DecisionTreeClassifier(max_depth=5, random_state=42)

# Train on training data
model.fit(X_train, y_train)

# Predict on test data
y_pred = model.predict(X_test)

# Print the classification report
print(classification_report(y_test, y_pred))`,
      },
    },
    {
      id: 'machine-learning-5',
      title: 'Lesson 5: Data Preprocessing',
      content: `Real-world data is messy. Features have wildly different scales, some columns have missing values, and categorical columns need to be converted to numbers before a model can use them. Preprocessing is the step that makes raw data model-ready.

WHY SCALING MATTERS

Many algorithms (KNN, LogisticRegression, SVMs, neural networks) are sensitive to feature scale. If one feature ranges from 0 to 1,000,000 and another from 0 to 1, the large-scale feature will dominate predictions. Tree-based models (DecisionTree, RandomForest) are scale-invariant.

STANDARD SCALER (Z-SCORE NORMALIZATION)

  from sklearn.preprocessing import StandardScaler

  scaler = StandardScaler()
  X_train_scaled = scaler.fit_transform(X_train)  # fit AND transform on train
  X_test_scaled  = scaler.transform(X_test)        # transform only on test

  Result: each feature has mean=0, std=1.
  Important: fit only on X_train; never on X_test. Fitting on X_test would leak test statistics into preprocessing.

MIN-MAX SCALER

  from sklearn.preprocessing import MinMaxScaler

  scaler = MinMaxScaler()  # scales to [0, 1] by default
  X_train_scaled = scaler.fit_transform(X_train)
  X_test_scaled  = scaler.transform(X_test)

ENCODING CATEGORICAL VARIABLES

Label Encoder — converts categories to integers (0, 1, 2 …)
  from sklearn.preprocessing import LabelEncoder
  le = LabelEncoder()
  y_encoded = le.fit_transform(y)         # for target labels
  — Do not use for feature columns in linear models; the integers imply an order.

One-Hot Encoding — creates a binary column for each category
  from sklearn.preprocessing import OneHotEncoder
  # or with pandas:
  X_encoded = pd.get_dummies(X, columns=['city', 'category'])
  — Safe for categorical features with no natural ordering.

HANDLING MISSING VALUES

  from sklearn.impute import SimpleImputer

  imputer = SimpleImputer(strategy='mean')    # or 'median', 'most_frequent'
  X_train_filled = imputer.fit_transform(X_train)
  X_test_filled  = imputer.transform(X_test)

SKLEARN PIPELINES — PUTTING IT ALL TOGETHER

A Pipeline chains preprocessing steps and a model so the same transformation is automatically applied during fit and predict:

  from sklearn.pipeline import Pipeline

  pipe = Pipeline([
      ('imputer', SimpleImputer(strategy='median')),
      ('scaler',  StandardScaler()),
      ('model',   LogisticRegression()),
  ])

  pipe.fit(X_train, y_train)
  y_pred = pipe.predict(X_test)   # imputes and scales X_test automatically

Pipelines prevent data leakage and simplify deployment.`,
      quiz: [
        {
          question: 'You have a StandardScaler. Which call sequence is correct?',
          options: [
            'fit_transform on X_test, then transform on X_train',
            'fit_transform on X_train, then transform on X_test',
            'fit_transform on X_train, then fit_transform on X_test',
            'transform on X_train, then fit on X_test',
          ],
          answer: 1,
        },
        {
          question: 'Why should you NOT use LabelEncoder on feature columns in a linear model?',
          options: [
            'LabelEncoder is too slow for feature columns',
            'The resulting integers imply a false numerical ordering between categories',
            'Linear models cannot accept integer inputs',
            'LabelEncoder only works on the target column',
          ],
          answer: 1,
        },
        {
          question: 'What is the main benefit of using a sklearn Pipeline?',
          options: [
            'It runs preprocessing on multiple CPU cores at once',
            'It ensures the same transformations are applied consistently and prevents data leakage',
            'It automatically selects the best algorithm for your data',
            'It removes the need for train_test_split',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write code to scale features using StandardScaler: fit the scaler on X_train, transform X_train, and transform X_test. Store results in X_train_scaled and X_test_scaled.',
        starterCode: `from sklearn.preprocessing import StandardScaler

# Create a StandardScaler instance
scaler = StandardScaler()

# Fit on training data AND transform it (one call)
X_train_scaled = scaler.

# Transform the test data (do NOT fit again)
X_test_scaled = scaler.`,
        solution: `from sklearn.preprocessing import StandardScaler

# Create a StandardScaler instance
scaler = StandardScaler()

# Fit on training data AND transform it (one call)
X_train_scaled = scaler.fit_transform(X_train)

# Transform the test data (do NOT fit again)
X_test_scaled = scaler.transform(X_test)`,
      },
    },
    {
      id: 'machine-learning-6',
      title: 'Lesson 6: Model Evaluation',
      content: `A single train/test split gives one measurement of performance, which can vary based on which samples ended up in which set. Cross-validation, hyperparameter tuning, and understanding the bias-variance tradeoff give a more reliable picture.

CROSS-VALIDATION

K-fold cross-validation splits the data into k equal folds and trains the model k times, each time using a different fold as the test set.

  from sklearn.model_selection import cross_val_score

  scores = cross_val_score(
      model, X, y,
      cv=5,              # 5-fold cross-validation
      scoring='accuracy'
  )

  print(scores)           # e.g. [0.82, 0.85, 0.80, 0.83, 0.86]
  print(scores.mean())    # 0.832  — more reliable than a single split
  print(scores.std())     # 0.021  — variance of the estimate

THE BIAS-VARIANCE TRADEOFF

High Bias (underfitting)
  — Model is too simple; makes the same kind of error repeatedly.
  — Low training accuracy AND low test accuracy.
  — Fix: more complex model, more features.

High Variance (overfitting)
  — Model is too complex; memorizes training data.
  — High training accuracy, low test accuracy.
  — Fix: more data, regularization, simpler model, pruning.

LEARNING CURVES
  — Plot training and validation scores vs. training set size.
  — Underfitting: both curves are low and converge.
  — Overfitting: training score is high, validation score is low with a large gap.

HYPERPARAMETER TUNING WITH GRIDSEARCHCV

  from sklearn.model_selection import GridSearchCV

  param_grid = {
      'max_depth': [3, 5, 10, None],
      'min_samples_split': [2, 5, 10],
  }

  grid_search = GridSearchCV(
      DecisionTreeClassifier(random_state=42),
      param_grid,
      cv=5,
      scoring='accuracy',
      n_jobs=-1,  # use all CPU cores
  )

  grid_search.fit(X_train, y_train)

  print(grid_search.best_params_)   # {'max_depth': 5, 'min_samples_split': 2}
  print(grid_search.best_score_)    # best cross-validated score
  best_model = grid_search.best_estimator_

RANDOMIZEDSEARCHCV
  — Like GridSearchCV but samples from distributions rather than trying every combination.
  — Much faster when the parameter space is large.
  — from sklearn.model_selection import RandomizedSearchCV

COMMON PITFALLS

Data leakage
  — Preprocessing (scaling, encoding) fitted on the full dataset before splitting.
  — Fix: use a Pipeline or fit preprocessors only on training data.

Class imbalance
  — One class has far fewer samples (e.g., 99% negative, 1% positive).
  — Accuracy is a misleading metric. Use F1, precision-recall, or ROC-AUC.
  — Fix: class_weight='balanced', oversampling (SMOTE), undersampling.

Target leakage
  — A feature in X contains information derived from y (the future leaks into the past).
  — Example: "was_refunded" predicting "fraud" when refunds happen after fraud is confirmed.

Test set contamination
  — Peeking at the test set to decide on preprocessing or model choice.
  — The test set should only be touched once: for the final evaluation.`,
      quiz: [
        {
          question: 'You run cross_val_score with cv=5 and get [0.80, 0.82, 0.78, 0.83, 0.81]. What is the best single estimate of your model\'s accuracy?',
          options: ['0.83 (the highest fold score)', '0.808 (the mean of all five scores)', '0.80 (the first fold score)', '0.78 (the worst fold score, to be conservative)'],
          answer: 1,
        },
        {
          question: 'Your model has 95% training accuracy and 72% test accuracy. This is most likely:',
          options: ['Underfitting', 'A good result', 'Overfitting', 'Data leakage'],
          answer: 2,
        },
        {
          question: 'What does n_jobs=-1 do in GridSearchCV?',
          options: [
            'Limits search to -1 parameter combinations (disables the search)',
            'Uses all available CPU cores to run searches in parallel',
            'Runs the search -1 times as fast as the default',
            'Disables randomization in the search',
          ],
          answer: 1,
        },
        {
          question: 'Which attribute of a fitted GridSearchCV gives you the model with the best found parameters?',
          options: ['grid_search.best_params_', 'grid_search.best_score_', 'grid_search.best_estimator_', 'grid_search.cv_results_'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write code to run 5-fold cross-validation on a DecisionTreeClassifier model using X and y, scoring by accuracy. Print the mean and standard deviation of the scores.',
        starterCode: `from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier

model = DecisionTreeClassifier(random_state=42)

# Run 5-fold cross-validation, scoring='accuracy'
scores = cross_val_score(
    # your arguments here
)

# Print the mean score and standard deviation
print(f"Mean accuracy: {scores.    :.3f}")
print(f"Std deviation: {scores.    :.3f}")`,
        solution: `from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier

model = DecisionTreeClassifier(random_state=42)

# Run 5-fold cross-validation, scoring='accuracy'
scores = cross_val_score(
    model, X, y,
    cv=5,
    scoring='accuracy',
)

# Print the mean score and standard deviation
print(f"Mean accuracy: {scores.mean():.3f}")
print(f"Std deviation: {scores.std():.3f}")`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = machineLearningModule;
if (typeof window !== 'undefined') window.machineLearningModule = machineLearningModule;
