import getData from "./getData.js"
import { updateUi, updateButtons } from "./updateUi.js"

getData()
  .then((data) => {
    updateUi(data)
    updateButtons(data)
  })
  .catch(console.log)
