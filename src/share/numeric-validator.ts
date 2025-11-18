
/**
 * NumericValidator class to enforce numeric input validation.
 */
export class NumericValidator {
    /**
     * Enforces numeric input validation on keypress events.
     * @param event KeyboardEvent
     * @returns valid input equal true, invalid input equal false
     */

  static isValidInput(event: KeyboardEvent): boolean {

    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '-']
    const trgElement = event.target as HTMLInputElement
    const buff  =  trgElement.value
    const currPosition = trgElement.selectionStart
    
        // Check if the pressed key is in the allowed list
    if (!allowedKeys.includes(event.key)) {
      event.preventDefault()
      return false
    }

    // Prevent multiple '.' decimal points   
    if (event.key === '.' && buff.includes('.')) {
      event.preventDefault()
      return false     
    }

    // Prevent multiple '-' signs or '-' not at the start
    if (event.key === '-') {

      if (buff.includes('-')) {  
        event.preventDefault()
        return false       
      }
      
      if (currPosition !== 0) {
        event.preventDefault()
        return false          
      }

    }

    // If all checks passed, the input is valid
    return true
  }
}   