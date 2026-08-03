/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2510386541")

  // remove field
  collection.fields.removeById("relation98179393")

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2510386541")

  // add field
  collection.fields.addAt(2, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_3523169148",
    "help": "",
    "hidden": false,
    "id": "relation98179393",
    "maxSelect": 0,
    "minSelect": 0,
    "name": "asset_id",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
})
