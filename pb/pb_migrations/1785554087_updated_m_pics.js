/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_589156514")

  // add field
  collection.fields.addAt(6, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_3406845341",
    "help": "",
    "hidden": false,
    "id": "relation4288725540",
    "maxSelect": 0,
    "minSelect": 0,
    "name": "office_id",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_589156514")

  // remove field
  collection.fields.removeById("relation4288725540")

  return app.save(collection)
})
