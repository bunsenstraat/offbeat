const paths={
play:'<path fill="currentColor" stroke="none" d="M5 4Q5 1 8 3L21 11Q23 12 21 13L8 21Q5 23 5 20Z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
layers:'<path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
tune:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
gear:'<path d="M10 2h4l.7 2.6 2 .9 2.5-1.1 2.1 3.5-2 2.2v3.8l2 2.2-2.1 3.5-2.5-1.1-2 .9L14 22h-4l-.7-2.6-2-.9-2.5 1.1-2.1-3.5 2-2.2v-3.8l-2-2.2 2.1-3.5 2.5 1.1 2-.9z"/><circle cx="12" cy="12" r="3.3"/>',
arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',up:'<path d="M5 19 19 5M6 5h13v13"/>',
flame:'<path fill="#fa552f" stroke="none" d="M10 1C12 9 2 10 4 17c2 8 15 7 16-1q.5-5-3-9 0 4-2 4Q16 5 10 1"/><path fill="#ffcc58" stroke="none" d="M12 13c0 3-6 6 0 9 4 0 4-6 0-9"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
sound:'<path d="M10 4 4 9H2v6h2l6 5zM14 8q4 4 0 8M17 4q8 8 0 16"/>',
check:'<path d="m4 12 5 5L20 6"/>',
spark:'<path stroke="none" fill="currentColor" d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"/>',
bars:'<path d="M3 10v4m4-8v12m5-16v20m5-15v10m4-8v6"/>',
book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>'
}
function icon(name,size=20){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const logo=`<svg viewBox="0 0 48 42" width="46" height="42" aria-hidden="true"><g transform="skewX(-13) translate(5 0)" fill="#171613"><rect x="1" y="15" width="5" height="13" rx="2.5"/><rect x="9" y="7" width="5" height="29" rx="2.5"/><rect x="17" y="1" width="6" height="41" rx="3"/><rect x="26" y="9" width="6" height="26" rx="3"/><rect x="35" y="14" width="6" height="15" rx="3"/></g></svg>`
const star=(x,y,s,c='#fff6dc')=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0 -34Q2 -2 23 0Q2 2 0 34Q-2 2 -23 0Q-2 -2 0 -34"/>`
const paper='#fff6df'
const art=[
`<g transform="translate(-28 90) rotate(-17) skewX(12)"><path d="M0 0H330V147H0z"/>${repeat(12,i=>`<rect x="${i*28}" y="4" width="26" height="132" fill="${paper}"/>`)}${repeat(11,i=>[2,6].includes(i%7)?'':`<rect x="${i*28+18}" width="17" height="85"/>`)}</g>${star(43,38,.78,'#171613')}${star(71,23,.33,'#171613')}`,
`<g transform="rotate(-13 140 70)">${repeat(5,i=>`<path d="M-20 ${37+i*12}C90 ${-46+i*12} 164 ${138+i*12} 321 ${21+i*12}" stroke="#181714" stroke-width="2.4" fill="none"/>`)}
<path d="M70 87V5l80 14v87h-6V40L76 25v62Z"/><ellipse cx="57" cy="87" rx="20" ry="14" transform="rotate(-14 57 87)"/><ellipse cx="132" cy="106" rx="20" ry="14" transform="rotate(-14 132 106)"/><g transform="translate(221 34) rotate(17)"><ellipse cy="62" rx="20" ry="13" transform="rotate(-22 0 62)"/><path d="M13 62v-87h5q6 16 24 20t17 36Q52 10 19 3v59Z"/></g></g>${star(179,27,.56)}`,
`<g transform="translate(134 100) rotate(-9)"><path d="M-105 0h210v80h-210z"/><ellipse rx="105" ry="33"/><ellipse rx="99" ry="28" fill="${paper}"/><ellipse rx="91" ry="22" stroke="black" stroke-width="2" fill="none"/>${repeat(7,i=>`<rect x="${i*30-93}" y="${18+14*Math.sin(i/6*3.14)}" width="6" height="60" fill="${paper}"/>`)}<g transform="rotate(-36) translate(0 -9)"><path d="M-5 3l172-6v15L-5 7z"/><ellipse cx="-8" cy="5" rx="11" ry="5"/></g><g transform="rotate(45) translate(-26 10)"><path d="M3 -2l-155-6V7L3 3z"/><ellipse cx="7" rx="10" ry="5"/></g></g><path d="M97 29 78 3l11-3 13 27zm14-3 1-24 10 2-7 22zm13 4 16-18 6 6-19 15z"/>`,
`<g transform="translate(145 134) rotate(-22)"><circle r="121"/>${repeat(13,i=>`<circle r="${55+i*5}" fill="none" stroke="${paper}" stroke-width="1" opacity=".58"/>`)}<circle r="49" fill="${paper}"/><circle r="7"/><path d="M-113 -43 -50 -17 -41 -35 -87 -84Z M60 -105 24 -48 44 -30 100 -68Z" fill="${paper}" opacity=".28"/></g>${star(59,42,.95)}${star(221,69,.63)}${star(244,47,.33)}`,
`<g transform="translate(18 0) rotate(12 120 90)">${repeat(7,i=>`<ellipse cx="${15+35*i}" cy="87" rx="27" ry="${23+55*Math.abs(Math.sin(i))}" fill="${i%2?paper:'#161513'}"/>`)}</g>`,
`<g transform="translate(136 145)">${repeat(24,i=>`<path transform="rotate(${i*15})" d="M0 0L-10 -130H10Z" fill="${i%2?paper:'#171513'}"/>`)}<circle r="64"/><circle r="36" fill="${paper}"/></g>`]
function drawing(n){return `<svg class="art" viewBox="0 0 280 137" fill="#171613" aria-hidden="true">${art[n%art.length]}</svg>`}
