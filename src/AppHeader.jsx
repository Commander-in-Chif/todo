const AppHeader = ({done, todo}) => {
  return(
    <div className="row">
      <div className="col-6">
        <h1>Мой список дел</h1>
      </div>
      <div className="col-6">
        <h1 className="text-secondary">{todo} активно,{done} сделано</h1>
      </div>
    </div>
  )
}

export default AppHeader;





