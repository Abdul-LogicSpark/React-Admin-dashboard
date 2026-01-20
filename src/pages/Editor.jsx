import React from 'react'
import { RichTextEditorComponent, HtmlEditor, Image, Inject, Link, QuickToolbar, Toolbar } from '@syncfusion/ej2-react-richtexteditor'
import Header from '../components/Header'
import { EditorData } from '../data/dummy'

const Editor = () => {
  return (
    <div className='m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl'>
      <Header category='Pages' title='Editor'/> 
      <RichTextEditorComponent>
        <EditorData/>
        <Inject services={[Image, Link, QuickToolbar, Toolbar, HtmlEditor]}/>
      </RichTextEditorComponent>
    </div>
  )
}

export default Editor
