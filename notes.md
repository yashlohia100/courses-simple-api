# courses-simple-api

## Error

### Duplicate key error

```json
{
  "status": "error",
  "message": "E11000 duplicate key error collection: courses-simple-db.courses index: title_1 dup key: { title: \"Web development course\" }",
  "error": {
    "errorResponse": {
      "index": 0,
      "code": 11000,
      "errmsg": "E11000 duplicate key error collection: courses-simple-db.courses index: title_1 dup key: { title: \"Web development course\" }",
      "keyPattern": {
        "title": 1
      },
      "keyValue": {
        "title": "Web development course"
      }
    },
    "index": 0,
    "code": 11000,
    "keyPattern": {
      "title": 1
    },
    "keyValue": {
      "title": "Web development course"
    },
    "statusCode": 500,
    "statusText": "error"
  },
  "stack": "MongoServerError: E11000 duplicate key error collection: courses-simple-db.courses index: title_1 dup key: { title: \"Web development course\" }\n    at InsertOneOperation.execute (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongodb\\lib\\operations\\insert.js:51:19)\n    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)\n    at async executeOperation (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongodb\\lib\\operations\\execute_operation.js:136:16)\n    at async Collection.insertOne (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongodb\\lib\\collection.js:154:16)"
}
```

## Validation error

```json
{
  "status": "error",
  "message": "Course validation failed: duration: Path `duration` is required.",
  "error": {
    "errors": {
      "duration": {
        "name": "ValidatorError",
        "message": "Path `duration` is required.",
        "properties": {
          "message": "Path `duration` is required.",
          "type": "required",
          "path": "duration"
        },
        "kind": "required",
        "path": "duration"
      }
    },
    "_message": "Course validation failed",
    "statusCode": 500,
    "statusText": "error",
    "name": "ValidationError",
    "message": "Course validation failed: duration: Path `duration` is required."
  },
  "stack": "ValidationError: Course validation failed: duration: Path `duration` is required.\n    at Document.invalidate (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\document.js:3312:32)\n    at C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\document.js:3073:17\n    at C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\schemaType.js:1388:9\n    at process.processTicksAndRejections (node:internal/process/task_queues:77:11)"
}
```

## Cast error

```json
{
  "status": "error",
  "message": "Course validation failed: price: Cast to Number failed for value \"abc\" (type string) at path \"price\"",
  "error": {
    "errors": {
      "price": {
        "stringValue": "\"abc\"",
        "valueType": "string",
        "kind": "Number",
        "value": "abc",
        "path": "price",
        "reason": {
          "generatedMessage": true,
          "code": "ERR_ASSERTION",
          "actual": false,
          "expected": true,
          "operator": "=="
        },
        "name": "CastError",
        "message": "Cast to Number failed for value \"abc\" (type string) at path \"price\""
      }
    },
    "_message": "Course validation failed",
    "statusCode": 500,
    "statusText": "error",
    "name": "ValidationError",
    "message": "Course validation failed: price: Cast to Number failed for value \"abc\" (type string) at path \"price\""
  },
  "stack": "ValidationError: Course validation failed: price: Cast to Number failed for value \"abc\" (type string) at path \"price\"\n    at Document.invalidate (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\document.js:3312:32)\n    at model.$set (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\document.js:1474:12)\n    at model.$set (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\document.js:1128:16)\n    at model.Document (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\document.js:177:12)\n    at model.Model (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\model.js:124:12)\n    at new model (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\model.js:4574:15)\n    at C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\model.js:2643:20\n    at Array.map (<anonymous>)\n    at Function.create (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\model.js:2631:34)\n    at file:///C:/Users/yash/Documents/Development/backend-projects/courses-simple-api/src/entities/courses/courseController.js:15:31"
}
```

## Invalid object id format

```json
{
  "status": "error",
  "message": "Cast to ObjectId failed for value \"66e23760c9e934afab65950\" (type string) at path \"_id\" for model \"Course\"",
  "error": {
    "stringValue": "\"66e23760c9e934afab65950\"",
    "valueType": "string",
    "kind": "ObjectId",
    "value": "66e23760c9e934afab65950",
    "path": "_id",
    "reason": {},
    "name": "CastError",
    "message": "Cast to ObjectId failed for value \"66e23760c9e934afab65950\" (type string) at path \"_id\" for model \"Course\""
  },
  "stack": "CastError: Cast to ObjectId failed for value \"66e23760c9e934afab65950\" (type string) at path \"_id\" for model \"Course\"\n    at SchemaObjectId.cast (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\schema\\objectId.js:250:11)\n    at SchemaType.applySetters (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\schemaType.js:1236:12)\n    at SchemaType.castForQuery (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\schemaType.js:1653:17)\n    at cast (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\cast.js:379:32)\n    at Query.cast (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\query.js:4868:12)\n    at Query._castConditions (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\query.js:2265:10)\n    at model.Query._findOne (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\query.js:2589:8)\n    at model.Query.exec (C:\\Users\\yash\\Documents\\Development\\backend-projects\\courses-simple-api\\node_modules\\mongoose\\lib\\query.js:4412:80)\n    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)\n    at async file:///C:/Users/yash/Documents/Development/backend-projects/courses-simple-api/src/entities/courses/courseController.js:24:18"
}
```

## Object id format valid but no document found

```json
{
  "status": "fail",
  "message": "No course found with that id.",
  "error": {
    "statusCode": 404,
    "statusText": "fail",
    "errorMessage": "No course found with that id.",
    "isOperational": true
  },
  "stack": "Error: No course found with that id.\n    at file:///C:/Users/yash/Documents/Development/backend-projects/courses-simple-api/src/entities/courses/courseController.js:28:17\n    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)"
}
```
