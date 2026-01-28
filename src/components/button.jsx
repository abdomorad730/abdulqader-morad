function Button({ text, className, id }) {
  return (
    <a onClick={(e)=>{
      e.preventDefault()
      const target= document.getElementById('counter')
      if(target&&id){
        const offset=window.innerHeight*0.15
        const top= target.getBoundingClientRect().top+window.scrollY-offset
        window.scrollTo({top,behavior:'smooth'})
      }

    }}     id={id} className={`relative z-1000 inline-block group cursor-pointer ${className}`}>
      <div className="cta-button p-4 rounded-lg bg-black-200 flex items-center justify-center relative overflow-hidden transition-all">
        <div className="bg-circle absolute -right-10 top-1/2 -translate-y-1/2 w-[130%] h-[130%] rounded-full bg-white-50 transition-all duration-500 group-hover:w-10 group-hover:h-10 group-hover:right-4"></div>

        <p className="text uppercase md:text-lg z-20 text-black transition-all duration-500 group-hover:text-white-50">
          {text}
        </p>

        <div className="arrow-wrapper absolute right-4 top-1/2 -translate-y-1/2 size-10 flex items-center justify-center rounded-full overflow-hidden transition-all group-hover:bg-white-50">
          <img
            src="assets/images/arrow-down.svg"
            alt="arrow"
            className="size-5 transition-all group-hover:filter-white"
          />
        </div>
      </div>
    </a>
  );
}

export default Button;
