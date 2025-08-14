---
mode: agent
tools: ['runCommands', 'editFiles', 'azure_summarize_topic', 'azure_query_azure_resource_graph', 'azure_generate_azure_cli_command', 'azure_get_auth_state', 'azure_get_current_tenant', 'azure_get_available_tenants', 'azure_set_current_tenant', 'azure_get_selected_subscriptions', 'azure_open_subscription_picker', 'azure_sign_out_azure_user', 'azure_diagnose_resource', 'azure_get_schema_for_Bicep', 'azure_list_activity_logs', 'azure_recommend_service_config', 'azure_check_pre-deploy', 'azure_azd_up_deploy', 'azure_check_app_status_for_azd_deployment', 'azure_get_dotnet_template_tags', 'azure_get_dotnet_templates_for_tag', 'azure_design_architecture', 'azure_config_deployment_pipeline', 'azure_check_region_availability', 'azure_check_quota_availability']
---

## Context

1. Run this terminal command to get the Current spec: !`cat spec/.current-spec 2>/dev/null`
2. Run this terminal command to check if tasks are approved: !`test -f spec/$(cat spec/.current-spec)/.tasks-approved && echo "Yes" || echo "No"`

## Your task

Deploy this project to Azure using GitHub Copilot for Azure (azure_*) tools. 

1. First, run the azure_check_pre-deploy tool to ensure all required files are ready for deployment
2. If azure_check_pre-deploy is successful, continue to run these steps to finish deploying
3. Use GitHub Copilot for Azure (azure_*) tools to deploy the project

When deployment is successful and complete, inform the user and share any relevant links to view in on the web, or use it as an API, etc.

