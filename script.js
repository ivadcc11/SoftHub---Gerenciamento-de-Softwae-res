// Dados iniciais dos softwares
const initialSoftwares = [
  {
    id: 1,
    nome: "Visual Studio Code",
    categoria: "Desenvolvimento",
    versao: "1.85.0",
    licenca: "Open Source",
    fabricante: "Microsoft",
    dataInstalacao: "2024-01-15",
  },
  {
    id: 2,
    nome: "Adobe Photoshop",
    categoria: "Design",
    versao: "2024",
    licenca: "Comercial",
    fabricante: "Adobe Inc.",
    dataInstalacao: "2024-02-10",
  },
  {
    id: 3,
    nome: "Microsoft Office 365",
    categoria: "Produtividade",
    versao: "16.0",
    licenca: "Comercial",
    fabricante: "Microsoft",
    dataInstalacao: "2024-01-05",
  },
  {
    id: 4,
    nome: "Norton Antivirus",
    categoria: "Segurança",
    versao: "22.24.1",
    licenca: "Comercial",
    fabricante: "NortonLifeLock",
    dataInstalacao: "2024-01-20",
  },
  {
    id: 5,
    nome: "PostgreSQL",
    categoria: "Banco de Dados",
    versao: "16.1",
    licenca: "Open Source",
    fabricante: "PostgreSQL Global Development Group",
    dataInstalacao: "2024-03-01",
  },
  {
    id: 6,
    nome: "Figma Desktop",
    categoria: "Design",
    versao: "116.16.8",
    licenca: "Freemium",
    fabricante: "Figma Inc.",
    dataInstalacao: "2024-02-15",
  },
  {
    id: 7,
    nome: "IntelliJ IDEA",
    categoria: "Desenvolvimento",
    versao: "2023.3",
    licenca: "Comercial",
    fabricante: "JetBrains",
    dataInstalacao: "2024-01-25",
  },
  {
    id: 8,
    nome: "Slack",
    categoria: "Produtividade",
    versao: "4.36.0",
    licenca: "Freemium",
    fabricante: "Slack Technologies",
    dataInstalacao: "2024-02-01",
  },
  {
    id: 9,
    nome: "MongoDB",
    categoria: "Banco de Dados",
    versao: "7.0.4",
    licenca: "Open Source",
    fabricante: "MongoDB Inc.",
    dataInstalacao: "2024-03-10",
  },
  {
    id: 10,
    nome: "Docker Desktop",
    categoria: "Desenvolvimento",
    versao: "4.26.1",
    licenca: "Freemium",
    fabricante: "Docker Inc.",
    dataInstalacao: "2024-02-20",
  },
]

// Carregar dados do localStorage ou usar dados iniciais
const softwares = JSON.parse(localStorage.getItem("softwares")) || initialSoftwares

// Salvar dados no localStorage
function saveSoftwares() {
  localStorage.setItem("softwares", JSON.stringify(softwares))
  updateStats()
}

// Variáveis para ordenação
let currentSortColumn = null
let currentSortDirection = "asc"

// Variável para armazenar ID do software a ser deletado
let softwareToDelete = null

// Função para renderizar a tabela
function renderTable(filteredSoftwares = softwares) {
  const tableBody = document.getElementById("tableBody")
  const noResults = document.getElementById("noResults")

  if (!tableBody) return

  tableBody.innerHTML = ""

  if (filteredSoftwares.length === 0) {
    if (noResults) noResults.style.display = "block"
    return
  }

  if (noResults) noResults.style.display = "none"

  filteredSoftwares.forEach((software) => {
    const row = document.createElement("tr")
    const badgeClass = `badge-${software.categoria.toLowerCase().replace(" ", "-")}`

    row.innerHTML = `
            <td>${software.id}</td>
            <td><strong>${software.nome}</strong></td>
            <td><span class="badge ${badgeClass}">${software.categoria}</span></td>
            <td>${software.versao}</td>
            <td>${software.licenca}</td>
            <td>
                <button class="btn btn-action btn-view" onclick="viewSoftware(${software.id})">Visualizar</button>
                <button class="btn btn-action btn-edit" onclick="editSoftware(${software.id})">Alterar</button>
                <button class="btn btn-action btn-delete" onclick="deleteSoftware(${software.id})">Excluir</button>
            </td>
        `
    tableBody.appendChild(row)
  })
}

// Função para visualizar detalhes do software
function viewSoftware(id) {
  const software = softwares.find((s) => s.id === id)
  if (!software) return

  const badgeClass = `badge-${software.categoria.toLowerCase().replace(" ", "-")}`
  const modalBody = document.getElementById("viewModalBody")
  modalBody.innerHTML = `
        <div class="detail-row">
            <div class="detail-label">ID:</div>
            <div class="detail-value">${software.id}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Nome:</div>
            <div class="detail-value"><strong>${software.nome}</strong></div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Categoria:</div>
            <div class="detail-value"><span class="badge ${badgeClass}">${software.categoria}</span></div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Versão:</div>
            <div class="detail-value">${software.versao}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Licença:</div>
            <div class="detail-value">${software.licenca}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Fabricante:</div>
            <div class="detail-value">${software.fabricante}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Data de Instalação:</div>
            <div class="detail-value">${formatDate(software.dataInstalacao)}</div>
        </div>
    `

  openModal("viewModal")
}

// Função para editar software
function editSoftware(id) {
  const software = softwares.find((s) => s.id === id)
  if (!software) return

  document.getElementById("editId").value = software.id
  document.getElementById("editNome").value = software.nome
  document.getElementById("editCategoria").value = software.categoria
  document.getElementById("editVersao").value = software.versao
  document.getElementById("editLicenca").value = software.licenca
  document.getElementById("editFabricante").value = software.fabricante
  document.getElementById("editDataInstalacao").value = software.dataInstalacao

  openModal("editModal")
}

// Função para salvar alterações
function saveChanges(event) {
  if (event) event.preventDefault()

  const id = Number.parseInt(document.getElementById("editId").value)
  const software = softwares.find((s) => s.id === id)

  if (!software) return

  const nome = document.getElementById("editNome").value.trim()
  const versao = document.getElementById("editVersao").value.trim()
  const fabricante = document.getElementById("editFabricante").value.trim()

  if (!nome || !versao || !fabricante) {
    showNotification("Por favor, preencha todos os campos obrigatórios!", "error")
    return
  }

  software.nome = nome
  software.categoria = document.getElementById("editCategoria").value
  software.versao = versao
  software.licenca = document.getElementById("editLicenca").value
  software.fabricante = fabricante
  software.dataInstalacao = document.getElementById("editDataInstalacao").value

  saveSoftwares()
  renderTable()
  closeModal("editModal")
  showNotification("Software atualizado com sucesso!", "success")
}

function openAddModal() {
  document.getElementById("addForm").reset()
  const today = new Date().toISOString().split("T")[0]
  document.getElementById("addDataInstalacao").value = today
  openModal("addModal")
}

function addNewSoftware(event) {
  if (event) event.preventDefault()

  const nome = document.getElementById("addNome").value.trim()
  const categoria = document.getElementById("addCategoria").value
  const versao = document.getElementById("addVersao").value.trim()
  const licenca = document.getElementById("addLicenca").value
  const fabricante = document.getElementById("addFabricante").value.trim()
  const dataInstalacao = document.getElementById("addDataInstalacao").value

  if (!nome || !categoria || !versao || !licenca || !fabricante || !dataInstalacao) {
    showNotification("Por favor, preencha todos os campos obrigatórios!", "error")
    return
  }

  const newId = Math.max(...softwares.map((s) => s.id), 0) + 1

  const newSoftware = {
    id: newId,
    nome,
    categoria,
    versao,
    licenca,
    fabricante,
    dataInstalacao,
  }

  softwares.push(newSoftware)
  saveSoftwares()
  renderTable()
  closeModal("addModal")
  showNotification("Software adicionado com sucesso!", "success")
}

function deleteSoftware(id) {
  softwareToDelete = id
  openModal("deleteModal")
}

function confirmDelete() {
  if (softwareToDelete === null) return

  const index = softwares.findIndex((s) => s.id === softwareToDelete)
  if (index !== -1) {
    softwares.splice(index, 1)
    saveSoftwares()
    renderTable()
    showNotification("Software excluído com sucesso!", "success")
  }

  softwareToDelete = null
  closeModal("deleteModal")
}

function filterTable() {
  const searchTerm = document.getElementById("searchInput")?.value.toLowerCase() || ""
  const categoryFilter = document.getElementById("categoryFilter")?.value || ""
  const licenseFilter = document.getElementById("licenseFilter")?.value || ""

  const filtered = softwares.filter((software) => {
    const matchesSearch =
      software.nome.toLowerCase().includes(searchTerm) ||
      software.categoria.toLowerCase().includes(searchTerm) ||
      software.fabricante.toLowerCase().includes(searchTerm)

    const matchesCategory = !categoryFilter || software.categoria === categoryFilter
    const matchesLicense = !licenseFilter || software.licenca === licenseFilter

    return matchesSearch && matchesCategory && matchesLicense
  })

  renderTable(filtered)
}

function sortTable(column) {
  if (currentSortColumn === column) {
    currentSortDirection = currentSortDirection === "asc" ? "desc" : "asc"
  } else {
    currentSortColumn = column
    currentSortDirection = "asc"
  }

  softwares.sort((a, b) => {
    let valueA = a[column]
    let valueB = b[column]

    if (column === "id") {
      valueA = Number.parseInt(valueA)
      valueB = Number.parseInt(valueB)
    } else {
      valueA = valueA.toString().toLowerCase()
      valueB = valueB.toString().toLowerCase()
    }

    if (valueA < valueB) return currentSortDirection === "asc" ? -1 : 1
    if (valueA > valueB) return currentSortDirection === "asc" ? 1 : -1
    return 0
  })

  renderTable()
}

// Função para abrir modal
function openModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
  }
}

// Função para fechar modal
function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.remove("active")
    document.body.style.overflow = "auto"
  }
}

// Fechar modal ao clicar fora
window.onclick = (event) => {
  if (event.target.classList.contains("modal")) {
    event.target.classList.remove("active")
    document.body.style.overflow = "auto"
  }
}

// Função para formatar data
function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

// Função para mostrar notificação
function showNotification(message, type = "success") {
  const notification = document.createElement("div")
  const bgColor = type === "success" ? "#10b981" : "#ef4444"

  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `
  notification.textContent = message

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

function updateStats() {
  const totalElement = document.getElementById("totalSoftwares")
  const openSourceElement = document.getElementById("openSourceCount")
  const comercialElement = document.getElementById("comercialCount")
  const categoriesElement = document.getElementById("categoriesCount")

  if (totalElement) {
    totalElement.textContent = softwares.length
  }

  if (openSourceElement) {
    const openSourceCount = softwares.filter((s) => s.licenca === "Open Source").length
    openSourceElement.textContent = openSourceCount
  }

  if (comercialElement) {
    const comercialCount = softwares.filter((s) => s.licenca === "Comercial").length
    comercialElement.textContent = comercialCount
  }

  if (categoriesElement) {
    const uniqueCategories = [...new Set(softwares.map((s) => s.categoria))]
    categoriesElement.textContent = uniqueCategories.length
  }
}

// Adicionar animações CSS dinamicamente
const style = document.createElement("style")
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)

// Inicializar quando a página carregar
document.addEventListener("DOMContentLoaded", () => {
  renderTable()
  updateStats()
})
