# OIS Designs local project archive

The local project is being backed up to `https://github.com/taliamekh/OIS-Designs` at Talia's request before its local folder is removed.

- The repository contains the app source, furniture and materials, design history, Unity handoff, fixtures and QA evidence. See `docs/planning/UNITY_PROJECT_HANDOFF.md` for the Unity rebuild plan and the separate Unity repository.
- The GitHub release `local-backup-2026-12-13` preserves the working folder, including ignored local artifacts, build snapshots, logs and installed dependency files. Repeated file content is stored once by SHA-256. The release index records every archived relative path and its content hash. Git history is retained in the repository and in a Git bundle attached to the release.
- The archive scripts and instructions will be attached to that release. To recover the normal project, clone this repository with Git LFS. To recover the full archived working folder, download the release assets and use its restore script. Extraction validates file contents and creates a fresh destination directory.
- The archive is a backup of existing work. Windows, browser and earlier export results remain tied to their original recorded snapshots. Physical-device acceptance remains recorded separately in the project documentation.

The remote release and its checks must be complete before local deletion. Final verification details belong to the release notes.
