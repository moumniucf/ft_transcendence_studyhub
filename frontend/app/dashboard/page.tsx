import { Input } from "postcss";

export default function dashboard(){
    return (<form>
      <label>
        Type here: 
        <input type="text" />
      </label>
      <p>You typed</p>
    </form>)
}