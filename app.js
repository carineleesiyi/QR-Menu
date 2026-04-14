import { supabase } from './supabase.js'

const grid = document.querySelector('.flavour-grid')

async function loadFlavours() {
    const { data, error } = await supabase
        .from('flavours')
        .select('*')
        .eq('available', true)
        .order('sort_order', { ascending: true })

    if (error) {
        console.error('Error loading flavours:', error)
        grid.innerHTML = '<p>Error loading flavours.</p>'
        return
    }

    if (!data || data.length === 0) {
        grid.innerHTML = '<p>No flavours available right now.</p>'
        return
    }

    grid.innerHTML = ''

    data.forEach(flavour => {
        const card = document.createElement('div')
        card.className = 'flavour-card'

        card.innerHTML = `
            <img class="flavour-image" src="${flavour.image_url}" alt="${flavour.name}">
            <div class="flavour-content">
                <h2>${flavour.name}</h2>
                <p>${flavour.description}</p>
            </div>
        `

        grid.appendChild(card)
    })
}

loadFlavours()