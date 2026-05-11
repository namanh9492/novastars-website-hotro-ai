const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

async function extractStructure() {
    const response = await fetch('https://hotro.novastars.vn');
    const html = await response.text();
    const $ = cheerio.load(html);
    
    const structure = [];
    
    // Attempt to extract from the primary menu
    $('ul.menu > li, ul.nav-menu > li, .primary-menu > li').each((i, el) => {
        const link = $(el).children('a').first();
        const title = link.text().trim();
        const url = link.attr('href');
        
        const item = { title, url, children: [] };
        
        // check for submenus
        $(el).find('ul.sub-menu > li').each((j, subEl) => {
            const subLink = $(subEl).children('a').first();
            item.children.push({
                title: subLink.text().trim(),
                url: subLink.attr('href')
            });
        });
        
        if (title) structure.push(item);
    });

    // If we didn't find standard WP menus, try to get main links
    if (structure.length === 0) {
        $('nav a').each((i, el) => {
            structure.push({
                title: $(el).text().trim(),
                url: $(el).attr('href')
            });
        });
    }

    fs.writeFileSync(path.join(__dirname, 'data', 'structure.json'), JSON.stringify(structure, null, 2));
    console.log("Structure saved to data/structure.json");
}

extractStructure();
