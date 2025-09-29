const listEl = document.querySelector(".list")
const buttonsListEl = document.querySelector(".buttons-list")

export const updateUi = function (data) {
  listEl.innerHTML = ""
  data.forEach((data) => {
    const liEl = document.createElement("li")
    const titleEl = document.createElement("h2")
    titleEl.textContent = data.title
    const descEL = document.createElement("p")
    descEL.textContent = data.body

    liEl.append(titleEl, descEL)
    listEl.append(liEl)
  })
}

export const updateButtons = function (data) {
  const categories = [...new Set(data.map(({ category }) => category))]

  categories.forEach((category) => {
    const liEl = document.createElement("li")
    const buttonEl = document.createElement("button")
    buttonEl.type = "button"
    buttonEl.textContent = category
    buttonEl.addEventListener("click", () => {
      updateUi(data.filter((obj) => obj.category === category))
    })

    liEl.append(buttonEl)
    buttonsListEl.append(liEl)
  })
}
