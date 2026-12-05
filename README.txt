CARE-WISE Streamlit starter
==========================

This is a first Streamlit port based on the Figma Make source ZIP supplied by the user.
The original Figma React/TypeScript source is retained in the figma_source folder.

RUN ON WINDOWS
1. Extract this ZIP to: C:\Users\lenovo\CAREWISE
2. Open Command Prompt.
3. Run:
   cd "%USERPROFILE%\CAREWISE"
   .venv\Scripts\activate
   python -m pip install -r requirements.txt
   streamlit run app.py
4. A browser tab should open with the local CARE-WISE app.

DATA
- This starter creates carewise_local.db in the project folder (SQLite).
- This is local demonstration storage, not a secure cloud database or production multi-user setup.
- Do not collect identifiable or sensitive participant data with this starter.
- Before a real participant pilot, add authentication, role permissions, secure hosted database,
  consent, retention/deletion procedures, backups, and a privacy review.

SCOPE / IMPORTANT
- This is a functional first conversion, not a pixel-perfect 1:1 React recreation.
- The five core navigation areas are recreated in Streamlit; quest names and descriptions are
  extracted from the supplied App.tsx source.
- Some Figma interactions (full date-based Peak Week scheduling, peer group messaging,
  complete original badge rules, and institutional aggregation) need a later conversion pass.
