/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_284712297")

  // remove field
  collection.fields.removeById("relation1435483833")

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_284712297")

  // add field
  collection.fields.addAt(1, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_3523169148",
    "help": "",
    "hidden": false,
    "id": "relation1435483833",
    "maxSelect": 0,
    "minSelect": 0,
    "name": "purchase_id",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
})
