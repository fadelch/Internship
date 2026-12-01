
import{ Reat,Component} from React
class D2 extends Component{
render(){
    const {name,age,city} = this.props
    return(
        <div>
            <h1>Welcome:{name}</h1>
            <h1>Age:{age}</h1>
            <h1>City:{city}</h1>
            </div>
    )
}


}
export default D2