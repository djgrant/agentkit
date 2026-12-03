---
name: code-comments
description: Use when writing or reviewing code comments.
sources: 
  - https://stackoverflow.blog/2021/12/23/best-practices-for-writing-code-comments/
  - https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=comments
  - https://google.github.io/styleguide/tsguide.html#comments-documentation
---

Follow these rules when you write or review comments:

## What to comment

- Comments should describe things that are not obvious from the code.
- Comments should not duplicate the code.
- Avoid merely restating the property or parameter name.
- Comments should be at a different level of detail than code.
- Comments should dispel confusion, not cause it.
- Explain unidiomatic code in comments.
- Add comments when fixing bugs.
- Use comments to mark incomplete implementations.
- Code will _usually_ benefit from more documentation than just variable names though!

## Comments and code quality

- Good comments do not excuse unclear code.
- If you can't write a clear comment, there may be a problem with the code.

## Links

- Provide links to the original source of copied code.
- Include links to external references where they will be most helpful.

## Documentation and implementation comments

- Use `/** JSDoc */` comments for documentation, i.e. comments a user of the code should read.
- Use `// line comments` for implementation comments, i.e. comments that only concern the implementation of the code itself.
- Do not describe the implementation in the interface documentation!

## Placement

- Look for "obvious" locations where people can easily find documentation.
- When a class, method, or property have both decorators like `@Component` and JsDoc, please make sure to write the JsDoc before the decorator.
- Do not write JsDoc between the Decorator and the decorated statement.

## Formatting

- Multi-line comments are indented at the same level as the surrounding code.
- They _must_ use multiple single-line comments (`//`-style), not block comment style (`/* */`).
- Comments are not enclosed in boxes drawn with asterisks or other characters.
- If a single-line comment overflows into multiple lines, it _must_ use the multi-line style with `/**` and `*/` on their own lines.

## JSDoc syntax

- Many tools extract metadata from JSDoc comments to perform code validation and optimization. As such, these comments _must_ be well-formed.
- JSDoc is written in Markdown, though it _may_ include HTML when necessary.
- Google style allows a subset of JSDoc tags.
- Most tags must occupy their own line, with the tag at the beginning of the line.
- Line-wrapped block tags are indented four spaces.
- Wrapped description text _may_ be lined up with the description on previous lines, but this horizontal alignment is discouraged.
- Do not indent when wrapping a `@desc` or `@fileoverview` description.

## What to document with JSDoc

- You _should_ also document all properties and methods (exported/public or not) … whose purpose is not immediately obvious from their name, as judged by your reviewer.
- Symbols that are only exported to be consumed by tooling, such as @NgModule classes, do not require comments.
- JSDoc comments for classes should provide the reader with enough information to know how and when to use the class, as well as any additional considerations necessary to correctly use the class.
- Textual descriptions may be omitted on the constructor.
- Method, parameter, and return descriptions may be omitted if they are obvious from the rest of the method’s JSDoc or from the method name and type signature.
- Method descriptions begin with a verb phrase that describes what the method does.
- This phrase is not an imperative sentence, but instead is written in the third person, as if there is an implied “This method …” before it.
- `@param` and `@return` lines are only required when they add information, and _may_ otherwise be omitted.

## JSDoc in TypeScript

- JSDoc type annotations are redundant in TypeScript source code.
- Do not declare types in `@param` or `@return` blocks, do not write `@implements`, `@enum`, `@private`, `@override` etc. on code that uses the `implements`, `enum`, `private`, `override` etc. keywords.
- To document these fields, use JSDoc’s `@param` annotation.

## Parameter name comments

- “Parameter name” comments should be used whenever the method name and parameter value do not sufficiently convey the meaning of the parameter.
- Before adding these comments, consider refactoring the method to instead accept an interface and destructure it to greatly improve call-site readability.
- “Parameter name” comments go before the parameter value, and include the parameter name and a `=` suffix.
- Existing code may use a legacy parameter name comment style, which places these comments after the parameter value and omits the `=`.
- Continuing to use this style within the file for consistency is acceptable.
