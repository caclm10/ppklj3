/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3523169148")

  // update collection data
  unmarshal({
    "name": "t_purchases"
  }, collection)

  // remove field
  collection.fields.removeById("select1757057761")

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3523169148")

  // update collection data
  unmarshal({
    "name": "t_assets"
  }, collection)

  // add field
  collection.fields.addAt(2, new Field({
    "help": "",
    "hidden": false,
    "id": "select1757057761",
    "maxSelect": 0,
    "name": "asset_type",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "select",
    "values": [
      "jaringan",
      "lisensi",
      "pendukung"
    ]
  }))

  return app.save(collection)
})
