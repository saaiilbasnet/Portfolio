---
title: 'What I Practiced in Advanced Database: PostgreSQL'
slug: advance-database-dsc-482
date: 2026-12-20
description: Notes from my Advanced Database practicals, covering SQL queries, PostgreSQL features, and PL/pgSQL routines.
seoTitle: Advanced Database Practicals with PostgreSQL | Saaiil Basnet
seoDescription: 'A look at my PostgreSQL practicals: joins, CTEs, indexes, views, window functions, upserts, PL/pgSQL, and an inventory management assignment.'
published: true
image: /images/blog/quincecreative-server-2891812.jpg
image_alt: image-for-advance-database
---

My Advanced Database practical repository is a collection of SQL exercises from two parts of the course: SQL features and PostgreSQL’s procedural language. Working through these examples has helped me connect query writing with the routines and rules that a database can enforce.

The practical files are available on [GitHub](https://github.com/saaiilbasnet/Advance-Database-DSC-482).

## Exploring SQL queries and database features

The first unit moves beyond basic `SELECT` statements. Its join examples include self joins, multiple joins, and a non-equi join that matches employee salaries to salary ranges. These patterns are useful when related information lives in separate tables or when the relationship is based on a range rather than equal keys.

Other files introduce common table expressions, indexes, views, and materialized views. A CTE gives a query a named intermediate result, which can make a multi-step query easier to follow. An index can help PostgreSQL find rows more efficiently, while a materialized view stores query results and needs to be refreshed when those results should reflect newer data.

The unit also includes window functions and upserts. The window function example ranks employees by salary within each department without collapsing the rows into one result per department. The upsert example uses `ON CONFLICT` to update an employee’s salary when the employee ID already exists.

## Moving into PL/pgSQL

The second unit focuses on writing procedural logic in PostgreSQL. The examples cover variables, conditional statements, loops, exceptions, and `RAISE` messages. It also contains exercises for functions, procedures, parameters, cursors, and triggers.

Functions and procedures both package database logic for reuse, but they serve different call patterns. A function returns a value or a set of values and can be used in queries. A procedure is called with `CALL` and can perform an operation such as updating records.

Triggers connect procedural code to table events. A trigger function can check or change data when an insert or update happens, keeping a rule close to the data it protects.

## The retail inventory assignment

One assignment asks for a small retail inventory workflow with product and sales tables. It calls for a function to calculate a purchase amount, a procedure to register a sale, a `BEFORE INSERT` trigger to reject invalid quantities or sales beyond available stock, an `AFTER INSERT` trigger to reduce stock, and a view for products with low inventory.

I like this exercise because it brings several topics together. The procedure coordinates a sale, the triggers enforce inventory rules around the insert, and the view gives the store a focused way to inspect low-stock products.

## What I’m taking away

These practicals show how PostgreSQL supports both declarative querying and reusable procedural logic. Joins and CTEs help shape results; indexes and materialized views address access and refresh needs; functions, procedures, and triggers help organize behavior around stored data.

I’m keeping the exercises in [my Advanced Database practical repository](https://github.com/saaiilbasnet/Advance-Database-DSC-482) as a record of what I’m learning and a place to revisit the examples as my database skills grow.
