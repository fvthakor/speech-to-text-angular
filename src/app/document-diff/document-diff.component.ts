import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
// import { html } from 'diff2html/lib-esm';
import { EditorModule } from 'primeng/editor';
import { ButtonModule } from 'primeng/button';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { SelectModule } from 'primeng/select';
// import { Diff2Html } from 'diff2html';
// import { createTwoFilesPatch } from 'diff';
import * as JsDiff from 'diff';
// import * as htmldiff from 'htmldiff-js'; // Import the new library
// import HtmlDiff from 'htmldiff-js';
// import * as HtmlDiff from 'htmldiff.js';
import diff from 'html-diff-ts';

import { SplitterModule } from 'primeng/splitter';




import { SafeHtmlPipe } from './safe-html.pipe';

interface DocumentVersion {
  title: string;
  description: string;
  content: string;
  createdAt: Date;
}

@Component({
  selector: 'app-document-diff',
  imports: [FormsModule, EditorModule, ButtonModule, AutoCompleteModule, SelectModule, SafeHtmlPipe, SplitterModule],
  templateUrl: './document-diff.component.html',
  styleUrl: './document-diff.component.scss',
  
})
export class DocumentDiffComponent {
 content = '';
  title = '';
  description = '';
  versions: DocumentVersion[] = [];
  diffHtml = '';

  v1Index: DocumentVersion | null = null;
  v2Index: DocumentVersion | null = null;

  // Save version with metadata
  saveVersion() {
    if (!this.title || !this.content) return;

    this.versions.push({
      title: this.title,
      description: this.description,
      content: this.content,
      createdAt: new Date()
    });

    // Reset metadata inputs
    this.title = '';
    this.description = '';
  }

  // Compare two versions
  compareVersions() {
    console.log(this.v1Index)
    console.log(this.v2Index)
    if (this.v1Index === null || this.v2Index === null) return;

    // const diffString = createTwoFilesPatch(
    //   this.v1Index.title,
    //   this.v2Index.title,
    //   this.v1Index.content,
    //   this.v2Index.content
    // );

//      const diffString = `
// diff --git a/file.txt b/file.txt
// --- a/file.txt
// +++ b/file.txt
// @@
// -${this.oldText}
// +${this.newText}
// `;

const oldText = this.decodeHtmlEntities(this.v1Index.content);
const newText = this.decodeHtmlEntities(this.v2Index.content);

// Now, pass the decoded text to diff2html
const diffString = JsDiff.createTwoFilesPatch('old.html', 'new.html', oldText, newText);


    // Convert diff to GitHub-style HTML
    // this.diffHtml = Diff2Html.html(diffString, {
    //   // inputFormat: 'diff',
    //   drawFileList: false,
    //   matching: 'lines',
    //   outputFormat: 'side-by-side' // or "line-by-line"
    // });


        this.diffHtml = diff(this.v1Index.content, this.v2Index.content);

  }

  decodeHtmlEntities(html: string): string {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return doc.documentElement.textContent ?? '';
  }
}
