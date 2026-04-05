import React from 'react';

class ItemsFilter extends React.Component {
    render() {
        const { onFilterChange } = this.props;
        return(
            <div className="btn-group w-100 mt-3" role="group">
                <input 
                type="radio" 
                className="btn-check" 
                name="btnradio" 
                id="btnradio1"
                onClick={() => onFilterChange('all')}
                />

                <label className="btn btn-outline-info" htmlFor="btnradio1">Всё</label>

                <input 
                type="radio" 
                className="btn-check" 
                name="btnradio" id="btnradio2"
                onClick={() => onFilterChange('active')}
                />

                <label className="btn btn-outline-info" htmlFor="btnradio2">Активно</label>

                <input 
                type="radio" 
                className="btn-check" 
                name="btnradio" 
                id="btnradio3"
                onClick={() => onFilterChange('done')}
                />

                <label className="btn btn-outline-info" htmlFor="btnradio3">Сделано</label>
            </div>
        )
    }
}

export default ItemsFilter;