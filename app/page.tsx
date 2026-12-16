"use client"

import localFont from 'next/font/local'
import { useState } from 'react'

const myFont = localFont({
  src: '../public/pcb.ttf',
})

const albums = [
  {
    name: "SOMA",
    cover: "/Soma_Cover_final.webp",
    link: "https://skrillex.lnk.to/soma"
  },
  {
    name: "THISTLE",
    cover: "/THISLE_COVER_FINAL_lq.webp",
    link: "https://skrillex.lnk.to/Thistle"
  },
  {
    name: "SMOKE",
    cover: "/smokesingle_final.webp",
    link: "https://skrillex.lnk.to/Smoke"
  },
]

const tourDates = [
    {
      year: 2026,
      dates: [
      {
        date: "Mar 14",
        name: "Lollapalooza Argentina",
        location: "Buenos Aires, Argentina",
        ticketLink: "https://www.allaccess.com.ar/event/lollapalooza-2026-venta-general?utm_source=boton&utm_medium=HOME&utm_campaign=Weblolla&utm_id=LollaWeb",
        past: true
      },
      {

        date: "Mar 15",
        name: "Lollapalooza Chile",
        location: "Santiago, Chile",
        ticketLink: "https://www.ticketmaster.cl/event/lollapalooza-chile-2026",
        past: true
      },
            {

        date: "Mar 17",
        name: "Lollapalooza Chile",
        location: "Santiago, Chile",
        ticketLink: "https://www.ticketmaster.cl/event/lollapalooza-chile-2026",
        past: true
      }
      ]
    },
]

interface Merch {
  front: string;
  back: string;
  sizesAvailable: Array<string>;
  name: string;
  price: number;
  specs: string
}

const merch: Array<Merch> = [
  {
    front: 'CLASSICLOGO_TEE_FRONT.webp',
    back: 'CLASSICLOGO_TEE_BACK.webp',
    sizesAvailable: ['S', 'M'],
    name: "Classic Logo Tee",
    price: 40,
    specs: '6.5OZ 100% COTTON',
  },
    {
    front: 'CLASSICLOGO_HOODIE_FRONT.webp',
    back: 'CLASSICLOGO_HOODIE_BACK.webp',
    sizesAvailable: ['S', 'M', 'L', 'XL'],
    name: "Classic Hoodie",
    price: 80,
    specs: '380GSM 100% COTTON',
  },
]

const sizes = ['S', 'M', 'L', 'XL', '2XL']

export default function Home() {
  const [cart, setCart] = useState<Array<{name: string; size: string;}>>([])
  const [selectedSizes, setSelectedSizes] = useState<Array<{name: string; size: string}>>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  let cartFlattened: Array<{name: string; size: string; amount: number}> = []

  cart.map(item => {
    const existingEntryIndex = cartFlattened.findIndex(i2 => item.name === i2.name && item.size === i2.size)
    if(existingEntryIndex>=0) {
      const newEntry = {...cartFlattened[existingEntryIndex]}
      newEntry.amount = newEntry.amount + 1
      cartFlattened.splice(existingEntryIndex, 1, newEntry);
    }
    else {
      cartFlattened = [...cartFlattened, {...item, amount: 1}]
    }
  })

  return (
    <>
      {isCartOpen ? 
        <div style={{width: '50%', position: 'fixed', height: '100%', right: 0, zIndex: 999, backgroundColor: 'black', paddingLeft: 24,  paddingRight: 24 }}>
          <div onClick={() => setIsCartOpen(false)} style={{ paddingBottom: 50}} className={myFont.className}>X Close</div>
          <div className={myFont.className} style={{paddingBottom: 24}}>Cart ({cart.length})</div>
          <div>
            {cartFlattened.map(cartItem => {
              const merchObject = merch.find(m => m.name === cartItem.name)
              if(!merchObject) return
              return <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                <hr style={{ borderTop: 'dotted 1px', width: '100%', color: 'white'}}/>
                <div style={{display: 'flex'}}>
                  <img src={merchObject.front} style={{width: '30%'}}/>
                  <div style={{width: '70%'}}>
                    <div>
                      {merchObject.name}
                    </div>
                    <div>
                      Size: {cartItem.size}
                    </div>
                    <div style={{paddingBottom: 24}}>
                      ${merchObject.price}
                    </div>
                    <div style={{display: 'flex', gap: 8}}>
                      <div>Quantity: </div>
                      <div 
                        style={{cursor: cartItem.amount === 1 ? 'not-allowed' : 'pointer'}} 
                        onClick={() => {
                          if(cartItem.amount === 1) {
                            return
                          }
                          const index = cart.findIndex(i => i.name === cartItem.name && i.size === cartItem.size)
                          if(index === -1) {
                            return
                          }
                          const newCart = [...cart]
                          newCart.splice(index, 1)
                          setCart(newCart)
                        }}>-</div>
                      <div>{cartItem.amount}</div>
                      <div 
                        style={{cursor: 'pointer'}} 
                        onClick={() => {
                          setCart([...cart, {name: cartItem.name, size: cartItem.size}])
                        }}>+</div>
                    </div>
                  </div>
                  <div onClick>
                    Remove
                  </div>
                </div>
                <hr style={{ borderTop: 'dotted 1px', width: '100%', color: 'white'}}/>
              </div>
            })}
          </div>
        </div>
      : <></>}
      <div className="flex flex-col">
          <img style={{position: "relative"}} src="/skrillex_head.webp" ></img>
          <div style={{ paddingTop: 200, display:"flex", flexDirection: "column", gap:200}}>
            {albums.map(a => <div style={{display:"flex", flexDirection: "column", gap:200}}>
              <div style={{textAlign:"right", position: "sticky", top: 0, fontSize: "100px" , fontFamily: "\"NT Bau\", sans-serif", color: "#959595" }}>
                {a.name}
              </div>
              <div style={{ position: "sticky", top: 0, backgroundColor: "var(--background)", width: "50%" }}  className={myFont.className}>
                {a.name}
              </div>
              <div>
                <div>
                  <a href={a.link}>
                    <img src={a.cover} alt={a.name} style={{height:"50%", width: "50%", paddingBottom: 24}} />
                  </a>
                  </div>
                  
                  <a href={a.link} className={myFont.className}>
                    + Listen
                  </a>
              </div>
            </div>
              )}
          </div>
          <div style={{ paddingTop: 200, display:"flex", flexDirection: "column", gap:200}}>
              <div style={{textAlign:"right", position: "sticky", top: 0, fontSize: "72px" , fontFamily: "\"NT Bau\", sans-serif" }}>
                Tours
              </div>
              <div style={{ position: "sticky", top: 0, backgroundColor: "var(--background)", width: "50%", }}  className={myFont.className}>
                Upcoming Dates
              </div>
            {tourDates.map(year => <div>
              <div style={{paddingBottom: 50}}  className={myFont.className}>
                {year.year}
              </div>
              {year.dates.map(date => <div style={{paddingBottom: 30}}>
                <div style={{paddingBottom: 30, textDecoration: date.past ? "line-through" : ''}} className={myFont.className}>
                  {date.date}
                </div>
                <div style={{textDecoration: date.past ? "line-through" : ''}} className={myFont.className}>
                  {date.name}
                </div>
                <div style={{paddingBottom: 30, textDecoration: date.past ? "line-through" : ''}} className={myFont.className}>
                  {date.location}
                </div>
                <a href={date.ticketLink} style={{textDecoration: date.past ? "line-through" : ''}}>
                  Tickets
                </a>
              </div>)}

              </div>)}
          </div>
          <div style={{ paddingTop: 200, display:"flex", flexDirection: "column", gap:200}}>
              <div style={{textAlign:"right", position: "sticky", top: 0, fontSize: "72px" , fontFamily: "\"NT Bau\", sans-serif" }}>
                CLASSICS
              </div>
              <div style={{ position: "sticky", top: 0, width: "100%", display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}  className={myFont.className}>
                <div>Classics</div>
                <div style={{cursor: 'pointer'}} onClick={() => setIsCartOpen(true)}>Cart ({cart.length})</div>
              </div>
            {merch.map(merchItem => 
              <div className={myFont.className}>
                <div style={{paddingBottom: 50, display: 'flex'}}>
                  <img src={merchItem.front} style={{maxWidth: '50%'}} />
                    <img src={merchItem.front} style={{maxWidth: '50%'}} />
                </div>
                <div style={{display: 'flex'}}>
                  <div style={{width: '60%'}}>
                    <div style={{display: 'flex', gap: 8}}>
                      {sizes.map(size => {
                        return <div 
                          onClick={() => {
                            console.log(selectedSizes, merchItem)
                            if(selectedSizes.some(s => merchItem.name === s.name && s.size === size)) return
                            if(!merchItem.sizesAvailable.some(s => s === size)) return
                            const newSelectedSizesArray = [...selectedSizes].filter(s => s.name !== merchItem.name && s.size !== size);
                            newSelectedSizesArray.push({name: merchItem.name, size})
                            setSelectedSizes(newSelectedSizesArray)
                          }}
                          style={{
                            textDecoration: merchItem.sizesAvailable.some(s => s===size) ? selectedSizes.some(s => s.name === merchItem.name && size === s.size) ? 'underline' : '' : 'line-through',
                            cursor: merchItem.sizesAvailable.some(s => s===size) ? 'pointer' : ''
                          }}>
                          {size}
                        </div>
                      })}
                    </div>
                    <div style={{paddingTop: 8, cursor: !!selectedSizes.find(s => s.name === merchItem.name) ? 'pointer' : ''}} onClick={() => {
                        const selectedSize = selectedSizes.find(s => s.name === merchItem.name)
                        if(!selectedSize) return
                        setCart([...cart, selectedSize])
                      }}>
                      Add To Cart
                    </div>
                  </div>
                  <div style={{width: '20%', display: 'flex', flexDirection: 'column', gap: 8}}>
                    <div>
                      {merchItem.name}
                    </div>
                    <div>
                      ${merchItem.price} USD
                    </div>
                  </div>
                  <div style={{width: '20%', display: 'flex', flexDirection: 'column', gap: 8}}>
                    <div>
                      SHIPS IN 3-5 BUSINESS DAYS
                    </div>
                    <div>
                      {merchItem.specs}
                    </div>
                    <div>
                      TRUE TO SIZE
                    </div>
                    <div>
                      ALL SALES ARE FINAL
                    </div>
                  </div>
                </div>
              </div>
              )}
          </div>
      </div>
    </>
  );
}
