// Shared chart helper. Counts come from the existing sample arrays, not fabricated trends.
function renderDashboardChart(data) {
  const chart = document.getElementById('rr-chart-bars');
  if (!chart) return;
  chart.replaceChildren();
  premiumText("rr-chart-total", data.reduce((sum,item)=>sum+item[1],0));
  const max = Math.max(1, ...data.map(item => item[1]));
  for (const [label, count] of data) {
    const column = document.createElement('div');
    column.className = 'rr-bar-column';
    const track = document.createElement('div');
    track.className = 'rr-bar-track';
    const bar = document.createElement('div');
    bar.className = 'rr-bar' + (count === 0 ? ' is-zero' : count === max ? ' is-peak' : '');
    bar.style.height = (count / max * 100) + '%';
    const value = document.createElement('span');
    value.className = 'rr-bar-value'; value.textContent = count;
    bar.append(value); track.append(bar);
    const name = document.createElement('span');
    name.className = 'rr-bar-label'; name.textContent = label;
    column.append(track, name); chart.append(column);
  }
}

// Shared overview helpers (no framework or persistent storage).
function premiumText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}
function premiumTable(headers, rows) {
  const target = document.getElementById('premium-recent');
  target.replaceChildren();
  if (!rows.length) { target.textContent = 'No records yet.'; return; }
  const table = document.createElement('table');
  const head = table.createTHead().insertRow();
  headers.forEach(label => {const th = document.createElement('th'); th.textContent = label; head.append(th);});
  const body = table.createTBody();
  rows.forEach(values => {const row = body.insertRow(); values.forEach((value,i) => {const cell = row.insertCell(); if(i===values.length-1){const tag=document.createElement('span');tag.className='premium-status '+(/cancel|reject/i.test(value)?'negative':/pending|upcoming|published|active/i.test(value)?'waiting':'');tag.textContent=value;cell.append(tag);}else cell.textContent=value;});});
  target.append(table);
}
// Search section names, with real navigation through the existing buttons.
function initializePremiumSearch(){
  const input=document.getElementById('premium-search'), results=document.getElementById('premium-search-results');
  const buttons=Array.from(document.querySelectorAll('.sidebar [data-page], .sidebar [data-section]'));
  input.addEventListener('input',function(){
    results.replaceChildren(); const query=input.value.trim().toLowerCase(); results.hidden=!query;
    if(!query)return;
    const matches=buttons.filter(b=>b.textContent.toLowerCase().includes(query));
    matches.forEach(b=>{const item=document.createElement('button'); item.type='button';item.textContent=b.textContent.trim();item.onclick=()=>{b.click();input.value='';results.hidden=true;};results.append(item);});
    if(!matches.length)results.textContent='No matching section.';
  });
  input.addEventListener('keydown',e=>{if(e.key==='Escape'){results.hidden=true;}if(e.key==='Enter'){e.preventDefault();results.querySelector('button')?.click();}});
  document.addEventListener('click',e=>{if(!e.target.closest('.premium-search'))results.hidden=true;});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();input.focus();}});
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initializePremiumSearch);
else initializePremiumSearch();

function premiumMetricIcons(target, names) {
  const paths={car:'M3 16l2-7h14l2 7v4h-3v-3H6v3H3z M7 13h2 M15 13h2',leaf:'M20 4C7 3 3 8 5 16c7 4 15-1 15-12z M4 21l11-12',wallet:'M3 6h18v13H3z M3 10h18 M15 15h3',users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21v-3a7 7 0 0 1 14 0v3 M17 4a4 4 0 0 1 0 8 M19 15a5 5 0 0 1 3 5',shield:'M12 3l8 4v6c0 4-4 7-8 9-4-2-8-5-8-9V7z M8 12l3 3 5-5'};
  Array.from(document.getElementById(target).children).forEach((card,i)=>{
    let badge=card.querySelector('.stat-icon');
    if(!badge){badge=document.createElement('span');badge.className='metric-icon';card.prepend(badge);}
    badge.innerHTML='<svg aria-hidden="true" class="rr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[names[i]]+'"/></svg>';
  });
}
