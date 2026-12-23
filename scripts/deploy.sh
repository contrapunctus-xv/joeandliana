#!/usr/bin/env bash
# Uploads build/ to AWS Amplify Hosting as a manual deployment.
# Needs AWS credentials for the account that holds the Amplify app.
set -euo pipefail
APP_ID="${AMPLIFY_APP_ID:-d1zx085t8as25y}"
BRANCH="${AMPLIFY_BRANCH:-main}"
REGION="${AWS_REGION:-us-east-1}"
cd "$(dirname "$0")/.."

ZIP="$(mktemp -d)/site.zip"
(cd build && zip -qr "$ZIP" .)

read -r JOB URL < <(aws amplify create-deployment --region "$REGION" --app-id "$APP_ID" \
  --branch-name "$BRANCH" --query '[jobId,zipUploadUrl]' --output text)
curl -sSf -X PUT -H 'Content-Type: application/zip' --data-binary "@$ZIP" "$URL"
aws amplify start-deployment --region "$REGION" --app-id "$APP_ID" --branch-name "$BRANCH" \
  --job-id "$JOB" >/dev/null

while :; do
  STATUS="$(aws amplify get-job --region "$REGION" --app-id "$APP_ID" --branch-name "$BRANCH" \
    --job-id "$JOB" --query job.summary.status --output text)"
  case "$STATUS" in
    SUCCEED) echo "Deployed job $JOB"; break ;;
    FAILED|CANCELLED) echo "Deployment $JOB $STATUS" >&2; exit 1 ;;
    *) sleep 5 ;;
  esac
done
